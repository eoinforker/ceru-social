// The app icon as a place: its paper layers cut into a den, with the crew looking out from behind them.
const DEN_TONES = {
  sky: ["#a9dff7", "#74caf0", "#43b4e8", "#1d9ad6", "#0f7db5", "#0b6291", "#0a496c", "#08324a", "#061f2f"],
  night: ["#2c6c91", "#1d5676", "#16445f", "#11364c", "#0d2a3c", "#0a202e", "#081823", "#06121b", "#050d14"],
};
function den(svg, { W, H, x, y, s, seats = [], tone = "sky", steps = [10, 21, 34, 50, 69, 92, 122, 160], fox = true, id = "d" }) {
  const OUT = "M24 22 L16 10 L8 26.8 V30 L32 54 L56 30 V26.8 L48 10 L40 22 Z";
  const TONE = DEN_TONES[tone];
  const at = `translate(${x - 32 * s} ${y - 32 * s}) scale(${s})`;
  const cut = (d, extra) => `<path d="${OUT}" transform="${at}" stroke-width="${2 * d}" stroke-linejoin="round" ${extra}/>`;
  // u is how far left or right of the chin, in logo units. The lip is an arc under the chin,
  // a straight 45 degree run, then an arc round the cheek.
  const lip = (u, d) => {
    const a = Math.abs(u), k = d * Math.SQRT1_2;
    if (a <= k) { const h = Math.sqrt(d * d - a * a); return [22 + h, Math.atan2(a, h)]; }
    if (a <= 24 + k) { return [22 - a + d * Math.SQRT2, Math.PI / 4]; }
    const o = Math.min(a - 24, d * 0.98), h = Math.sqrt(d * d - o * o);
    return [-2 + h, Math.atan2(o, h)];
  };
  const seat = ([, name, u, size, sink = 0.05, lean = 0.8], d) => {
    const [v, slope] = lip(u, d);
    const turn = -Math.sign(u) * slope * lean, gap = Math.sin(slope * (1 - lean)) * 0.42 + sink;
    // The art ends about 7% above the bottom of its square.
    return `<g transform="translate(${x + u * s} ${y + v * s}) rotate(${turn * 180 / Math.PI})"><image href="${K.animal(name)}" x="${-size / 2}" y="${-size * (0.93 - gap)}" width="${size}" height="${size}" filter="url(#${id}pop)"/></g>`;
  };
  let defs = `<filter id="${id}lip0" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0b5f8d" flood-opacity=".6"/></filter><filter id="${id}lip" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#02131f" flood-opacity=".4"/><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#02131f" flood-opacity=".55"/></filter>
    <filter id="${id}pop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#02131f" flood-opacity=".5"/></filter>
    <radialGradient id="${id}glow" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y - 30}" r="${44 * s}"><stop offset="0" stop-color="${tone === "sky" ? "#eefaff" : "#4d9cc4"}"/><stop offset="1" stop-color="${tone === "sky" ? "#8fd4f3" : "#25607f"}"/></radialGradient>
    <linearGradient id="${id}fox" x1="0" y1="10" x2="0" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${tone === "sky" ? "#0d679c" : "#fffaf0"}"/><stop offset="1" stop-color="${tone === "sky" ? "#04293f" : "#efe6d2"}"/></linearGradient>
    <linearGradient id="${id}rim" x1="0" y1="0" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".04"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>`;
  steps.forEach((d, i) => {
    defs += `<mask id="${id}m${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${cut(d, 'fill="#000" stroke="#000"')}</mask>
      <mask id="${id}e${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${cut(d + 2.6 / s, 'fill="#fff" stroke="#fff"')}${cut(d, 'fill="#000" stroke="#000"')}</mask>
      <linearGradient id="${id}g${i}" x1="0" y1="0" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${TONE[i]}"/><stop offset="1" stop-color="${TONE[Math.min(i + 2, 8)]}"/></linearGradient>`;
  });
  const ink = tone === "sky" ? "#0a4b72" : "#fbf4e6";
  let body = `<rect width="${W}" height="${H}" fill="url(#${id}glow)"/>`;
  if (fox) {
    body += `<g transform="${at}" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id}pop)"><path d="M24 22 L16 10 L8 26.8 V30 L32 54 L56 30 V26.8 L48 10 L40 22" stroke="url(#${id}fox)" stroke-width="8"/><path d="M18.8 29.6 q3.2 3 6.4 0 M38.8 29.6 q3.2 3 6.4 0" stroke="${ink}" stroke-width="4"/><path d="M28.8 40.8 H35.2 L32 45 Z" fill="#ff8a4c" stroke="#ff8a4c" stroke-width="2.8"/></g>`;
  }
  steps.forEach((d, i) => {
    body += seats.filter((q) => q[0] === i).map((q) => seat(q, d)).join("");
    body += `<g filter="url(#${id}lip${i < 2 ? "0" : ""})"><rect width="${W}" height="${H}" fill="url(#${id}g${i})" mask="url(#${id}m${i})"/></g><rect width="${W}" height="${H}" fill="url(#${id}rim)" mask="url(#${id}e${i})" opacity="${Math.max(0.16, 1 - i * 0.15)}"/>`;
  });
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = `<defs>${defs}</defs>${body}`;
}
