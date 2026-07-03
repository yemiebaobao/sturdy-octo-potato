export default async function handler(req) {
  if (req.method !== "POST") return new Response("仅支持POST请求", {status:405})
  const LLM_KEY = process.env.LLM_API_KEY
  const LLM_BASE = process.env.LLM_BASE_URL
  if(!LLM_KEY || !LLM_BASE){
    return Response.json({error:"服务器密钥未配置"},{status:500})
  }
  const body = await req.json()
  try{
    const res = await fetch(`${LLM_BASE}/v1/chat/completions`, {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${LLM_KEY}`
      },
      body:JSON.stringify(body)
    })
    const data = await res.json()
    return Response.json(data)
  }catch(err){
    return Response.json({error:"LLM接口请求失败"},{status:500})
  }
}