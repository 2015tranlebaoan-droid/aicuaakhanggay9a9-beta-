/**
 * AI của BKhang gầy 9A9 (Beta) - Cloudflare Worker API starter
 * Configure secrets with: wrangler secret put OPENAI_API_KEY
 * Never expose provider keys in browser code.
 */
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  const cors = { "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Authorization" };
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  const json = (data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}});
  if(url.pathname==="/api/health") return json({ok:true,app:"AI của BKhang gầy 9A9 (Beta)"});
  if(url.pathname==="/api/chat" && request.method==="POST") {
   if(!env.OPENAI_API_KEY) return json({error:"OPENAI_API_KEY is not configured"},503);
   let body; try { body=await request.json(); } catch { return json({error:"Invalid JSON"},400); }
   if(!Array.isArray(body.messages)||!body.model) return json({error:"model and messages are required"},400);
   const upstream=await fetch((env.OPENAI_BASE_URL||"https://api.openai.com/v1")+"/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:body.model,messages:body.messages,stream:!!body.stream})});
   return new Response(upstream.body,{status:upstream.status,headers:{...cors,"Content-Type":upstream.headers.get("Content-Type")||"application/json"}});
  }
  return json({error:"Not found"},404);
 }
};
