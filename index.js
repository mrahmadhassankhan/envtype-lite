// Validate and type process.env in one call. Zero dependencies. Collects ALL errors, not just the first.
export function env(schema, source = process.env) {
  const out = {}, errors = [];
  for (const [key, spec0] of Object.entries(schema)) {
    const spec = typeof spec0 === 'string' ? { type: spec0 } : spec0;
    let raw = source[key];
    if (raw === undefined || raw === '') {
      if ('default' in spec) { out[key] = spec.default; continue; }
      if (spec.optional) { out[key] = undefined; continue; }
      errors.push(`${key} is required${spec.description ? ' (' + spec.description + ')' : ''}`); continue;
    }
    try {
      let v;
      switch (spec.type ?? 'string') {
        case 'string': v = raw; break;
        case 'number': v = Number(raw); if (!Number.isFinite(v)) throw new Error('must be a number'); break;
        case 'int': v = Number(raw); if (!Number.isInteger(v)) throw new Error('must be an integer'); break;
        case 'boolean': { const t = raw.toLowerCase(); if (['true', '1', 'yes', 'on'].includes(t)) v = true; else if (['false', '0', 'no', 'off'].includes(t)) v = false; else throw new Error('must be true or false'); break; }
        case 'url': v = new URL(raw).href; break;
        case 'json': v = JSON.parse(raw); break;
        case 'list': v = raw.split(',').map((x) => x.trim()).filter(Boolean); break;
        default: throw new Error('unknown type ' + spec.type);
      }
      if (spec.choices && !spec.choices.includes(v)) throw new Error('must be one of: ' + spec.choices.join(', '));
      if (typeof v === 'number') { if (spec.min !== undefined && v < spec.min) throw new Error('must be >= ' + spec.min); if (spec.max !== undefined && v > spec.max) throw new Error('must be <= ' + spec.max); }
      out[key] = v;
    } catch (e) { errors.push(`${key} ${e.message.startsWith('must') ? e.message : 'is invalid (' + e.message + ')'}`); }
  }
  if (errors.length) { const err = new Error('Invalid environment:\n - ' + errors.join('\n - ')); err.errors = errors; throw err; }
  return out;
}
export default env;
