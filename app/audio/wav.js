// WAV encoding (PCM 16/24/32 and float32) for export, plus AudioBuffer helpers.

export function encodeWav(channels, sampleRate, { bitDepth = 24 } = {}) {
  const numCh = channels.length;
  const n = channels[0].length;
  const isFloat = bitDepth === 32;
  const bytesPer = isFloat ? 4 : bitDepth / 8;
  const dataBytes = n * numCh * bytesPer;
  const buf = new ArrayBuffer(44 + dataBytes);
  const v = new DataView(buf);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); v.setUint32(4, 36 + dataBytes, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true);
  v.setUint16(20, isFloat ? 3 : 1, true); v.setUint16(22, numCh, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * numCh * bytesPer, true);
  v.setUint16(32, numCh * bytesPer, true); v.setUint16(34, isFloat ? 32 : bitDepth, true);
  str(36, 'data'); v.setUint32(40, dataBytes, true);
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < numCh; c++) {
      const x = Math.max(-1, Math.min(1, channels[c][i]));
      if (isFloat) { v.setFloat32(o, x, true); o += 4; }
      else if (bitDepth === 16) { v.setInt16(o, x < 0 ? x * 32768 : x * 32767, true); o += 2; }
      else if (bitDepth === 24) { const s = Math.round(x < 0 ? x * 8388608 : x * 8388607); v.setUint8(o, s & 255); v.setUint8(o + 1, (s >> 8) & 255); v.setUint8(o + 2, (s >> 16) & 255); o += 3; }
      else { v.setUint8(o, Math.round((x + 1) * 127.5)); o += 1; }
    }
  }
  return buf;
}

export function audioBufferToWav(buffer, opts) {
  const chans = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) chans.push(buffer.getChannelData(c));
  return encodeWav(chans, buffer.sampleRate, opts);
}

export function download(blob, filename) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export async function transcode(wavArrayBuffer, { format, preset, name, sampleRate, channels }) {
  const q = new URLSearchParams({ format, preset: preset || '', name: name || 'sfx', sampleRate: String(sampleRate), channels: String(channels) });
  const res = await fetch('/api/transcode?' + q.toString(), { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: wavArrayBuffer });
  if (!res.ok) throw new Error(await res.text());
  return res.blob();
}
