/** Compresses and expands paintings away from the drawing thread, so autosave never makes a brush stutter. */
const w = self as unknown as { onmessage: (e: MessageEvent) => void; postMessage(m: unknown, t?: Transferable[]): void };
w.onmessage = async (e: MessageEvent<{ id: number; op: 'zip' | 'unzip'; parts?: Uint8Array[]; blob?: Blob }>) => {
  const { id, op, parts, blob } = e.data;
  try {
    if (op === 'zip') { const cs = new CompressionStream('gzip'), out = new Response(cs.readable).blob(), wr = cs.writable.getWriter(); for (const p of parts!) for (let i = 0; i < p.length; i += 1 << 20) await wr.write(p.subarray(i, i + (1 << 20)) as Uint8Array<ArrayBuffer>); await wr.close(); w.postMessage({ id, blob: new Blob([await out], { type: 'application/gzip' }) }); }
    else { const b = await new Response(blob!.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); w.postMessage({ id, buf: b }, [b]); }
  } catch (err) { w.postMessage({ id, error: String(err) }); }
};
