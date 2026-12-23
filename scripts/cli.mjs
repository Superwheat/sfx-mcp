#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const help = [
  'sfx mcp                         Start the local MCP server on stdio',
  'sfx mcp --config                Print a client configuration',
  'sfx generate SOUND [SEED] [N]   One name or comma-separated names, N variations each',
  'sfx search "metal hit" splash   Find recordings for each query',
  'sfx listen ID [ID ...]          Save an audition WAV and report measurements',
  'sfx render recipe.json          Render a recipe (use - for JSON on stdin)',
  'sfx batch batch.json            Render recipes and save one audition reel',
  'sfx kit                         How to make a sound in code when no recording fits',
  'sfx remember NAME SOURCE NOTE   Save a user-approved reference for searches',
  'sfx compare old.wav new.wav     Create a side-by-side listening review',
  'sfx download                    Fetch every recording now (2.6 GB) to work offline',
  'sfx <tool> --help               Print the tool input schema',
].join('\n');

async function main([command, ...args]) {
  if (!command || command === '--help') return console.log(help);
  if (command === 'mcp' && args[0] === '--config') {
    const sfx = process.platform === 'win32'
      ? { command: 'cmd.exe', args: ['/d', '/c', 'sfx', 'mcp'] }
      : { command: 'sfx', args: ['mcp'] };
    return console.log(JSON.stringify({ mcpServers: { sfx } }, null, 2));
  }
  if (command === 'download') {
    const { catalog, installed, need } = await import('./library.mjs');
    if (!installed) return console.log('This checkout already has the recordings.');
    let shown = -1;
    await need(catalog().keys(), (done, total) => {
      const percent = Math.floor(done / total * 100);
      if (percent > shown) console.log((shown = percent) + '%');
    });
    return console.log('Every recording is on this computer.');
  }
  const { server } = await import('./mcp.mjs');
  if (command === 'mcp') {
    const { StdioServerTransport } = await import('@modelcontextprotocol/sdk/server/stdio.js');
    return server.connect(new StdioServerTransport());
  }

  // Keep the terminal and MCP clients on the same schemas, defaults and tool handlers.
  const { Client } = await import('@modelcontextprotocol/sdk/client/index.js');
  const { InMemoryTransport } = await import('@modelcontextprotocol/sdk/inMemory.js');
  const client = new Client({ name: 'sfx-cli', version: '1.0.0' });
  const [local, remote] = InMemoryTransport.createLinkedPair();
  await server.connect(remote);
  await client.connect(local);
  try {
    const name = 'sfx_' + command;
    const tool = (await client.listTools()).tools.find(t => t.name === name);
    if (!tool) throw new Error(help);
    if (args[0] === '--help') return console.log(JSON.stringify(tool.inputSchema, null, 2));
    let input;
    if (command === 'generate') {
      if (!args.length || args.length > 3) throw new Error(help);
      input = { sound: args[0].split(','), seed: args[1] && Number(args[1]), count: args[2] && Number(args[2]) };
    }
    if (command === 'search') input = { queries: args };
    if (command === 'listen') input = { sources: args.map(localFile) };
    if (command === 'render' || command === 'batch') {
      if (args.length !== 1) throw new Error(help);
      input = JSON.parse(fs.readFileSync(args[0] === '-' ? 0 : args[0], 'utf8').replace(/^\uFEFF/, ''));
      for (const recipe of command === 'batch' ? input.recipes ?? [] : [input]) {
        if (recipe.previous) recipe.previous = localFile(recipe.previous);
        for (const layer of recipe.layers ?? []) layer.source = localFile(layer.source);
      }
    }
    if (command === 'remember') {
      if (args.length !== 3) throw new Error(help);
      input = { name: args[0], source: localFile(args[1]), note: args[2] };
    }
    if (command === 'compare') {
      if (args.length !== 2) throw new Error(help);
      input = { pairs: [{ name: path.basename(args[1]), previous: localFile(args[0]), current: localFile(args[1]) }] };
    }
    const reply = await client.callTool({ name, arguments: input }, undefined, { timeout: 240000 });
    if (reply.isError) throw new Error(reply.content[0].text);
    if (command === 'kit') return console.log(reply.content[0].text);
    const data = reply.structuredContent;
    const audio = reply.content.find(c => c.type === 'audio');
    if (audio && command !== 'render') {
      const reel = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sfx-')), 'audition.wav');
      fs.writeFileSync(reel, Buffer.from(audio.data, 'base64'));
      if (command === 'listen') data.file = reel;
      else data.audition = reel;
    }
    console.log(JSON.stringify(data, null, 2));
  } finally {
    await client.close();
  }
}

function localFile(id) {
  return typeof id === 'string' && /\.wav$/i.test(id) && fs.existsSync(id) ? path.resolve(id) : id;
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
