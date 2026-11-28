export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "*").split(",").map(x => x.trim());
  const corsOrigin = allowed.includes("*") || allowed.includes(origin) ? (allowed.includes("*") ? "*" : origin) : "null";
  const headers = {
   "Access-Control-Allow-Origin": corsOrigin,
   "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
   "Access-Control-Allow-Headers": "Content-Type, Authorization",
   "Vary": "Origin"
  };
  if (request.method === "OPTIONS") return new Response(null, { headers });
  const url = new URL(request.url);
  if (url.pathname === "/api/health" && request.method === "GET")
   return Response.json({ ok: true }, { headers });
  if (url.pathname !== "/api/submissions")
   return Response.json({ error: "not found" }, { status: 404, headers });
  if (request.method === "POST") {
   let body;
   try { body = await request.json(); } catch { return Response.json({ error: "invalid JSON" }, { status: 400, headers }); }
   const text1 = typeof body.text1 === "string" ? body.text1.trim() : "";
   const text2 = typeof body.text2 === "string" ? body.text2.trim() : "";
   if (!text1 || !text2 || text1.length > 500 || text2.length > 500)
    return Response.json({ error: "completa ambos textos (máximo 500 caracteres cada uno)" }, { status: 400, headers });
   await env.DB.prepare("INSERT INTO submissions (text1, text2, created_at) VALUES (?, ?, ?)")
    .bind(text1, text2, new Date().toISOString()).run();
   return Response.json({ ok: true }, { status: 201, headers });
  }
  if (request.method === "GET") {
   const token = request.headers.get("Authorization") || "";
   if (!env.ADMIN_TOKEN || token !== "Bearer " + env.ADMIN_TOKEN)
    return Response.json({ error: "unauthorized" }, { status: 401, headers });
   const result = await env.DB.prepare("SELECT id, text1, text2, created_at FROM submissions ORDER BY id DESC LIMIT 100").all();
   return Response.json({ items: result.results || [] }, { headers });
  }
  return Response.json({ error: "method not allowed" }, { status: 405, headers });
 }
};