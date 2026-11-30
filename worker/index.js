// Recibe el formulario de "Pídeme un video" y lo manda a Telegram.
// Secreto: TG_TOKEN (wrangler secret put). Variable: TG_CHAT (wrangler.toml).
const ORIGINS = ["https://itskeo1.whop.site"];
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("ok", { headers: cors });

    let d;
    try { d = await req.json(); } catch { return new Response("bad", { status: 400, headers: cors }); }
    if (d.web) return new Response("ok", { headers: cors }); // trampa anti-bots

    const tel = String(d.telefono || "").replace(/\D/g, "").replace(/^0+/, "");
    const cod = String(d.codigo || "").replace(/\D/g, "");
    const pres = parseFloat(d.presupuesto);
    if (!String(d.nombre || "").trim() || !String(d.idea || "").trim() || tel.length < 6 || tel.length > 15 || !cod || !(pres >= 1))
      return new Response("invalid", { status: 422, headers: cors });

    const texto =
      `🎬 <b>Nuevo video</b>\n` +
      `━━━━━━━━━━━━━━\n\n` +
      `👤 <b>Nombre:</b> ${esc(String(d.nombre).trim().slice(0, 80))}\n` +
      `💵 <b>Presupuesto:</b> ${esc(pres)} USD\n` +
      `📱 <b>WhatsApp:</b> <a href="https://wa.me/${cod}${tel}">+${cod} ${tel}</a>\n\n` +
      `💡 <b>Idea:</b>\n${esc(String(d.idea).trim().slice(0, 2000))}`;

    if (!env.TG_TOKEN) return new Response("falta TG_TOKEN", { status: 500, headers: cors });
    const r = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TG_CHAT, text: texto, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (r.ok) return new Response("ok", { headers: cors });
    const e = await r.json().catch(() => ({}));
    return new Response("telegram: " + (e.description || r.status), { status: 502, headers: cors });
  },
};
