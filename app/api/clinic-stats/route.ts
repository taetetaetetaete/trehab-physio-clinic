import { timingSafeEqual } from "node:crypto"
const url=process.env.UPSTASH_REDIS_REST_KV_REST_API_URL
const token=process.env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN
const secret=process.env.TREHAB_STATS_PASSWORD
const actions=["view","booking_click","line","email","phone","map"]
const sources=["google","maps","chatgpt","gemini","perplexity","copilot","internal","other"]
const key=()=>"trehab:public-stats:"+new Date(Date.now()+7*3600000).toISOString().slice(0,7)
async function run(commands:(string|number)[][]){
  const r=await fetch(url+"/pipeline",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(commands),cache:"no-store",signal:AbortSignal.timeout(3000)})
  if(!r.ok)throw Error("Stats unavailable")
  const rows=await r.json()
  if(rows.some((r:{error?:string})=>r.error))throw Error("Stats unavailable")
  return rows[0].result
}
export async function POST(req:Request){
  if(!url||!token||!secret)return new Response(null,{status:204})
  const h=req.headers
  if(h.get("sec-fetch-site")!=="same-origin"||h.get("content-type")!=="application/json"||Number(h.get("content-length")??999)>150)return new Response(null,{status:400})
  try{
    const {action,source}=await req.json()
    if(!actions.includes(action)||!sources.includes(source))return new Response(null,{status:400})
    const country=h.get("x-vercel-ip-country")||"XX"
    const k=key()
    await run([["HINCRBY",k,source+":"+action,1],["HINCRBY",k,"country:"+(/^[A-Z]{2}$/.test(country)?country:"XX")+":"+action,1],["EXPIRE",k,7776000]])
    return new Response(null,{status:204})
  }catch{return new Response(null,{status:503})}
}
export async function GET(req:Request){
  const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex","Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'"}
  if(!secret||!url||!token)return new Response("Dashboard not configured",{status:503,headers})
  const expected=Buffer.from("Basic "+Buffer.from("admin:"+secret).toString("base64"))
  const given=Buffer.from(req.headers.get("authorization")||"")
  if(expected.length!==given.length||!timingSafeEqual(expected,given))return new Response(null,{status:401,headers:{...headers,"WWW-Authenticate":'Basic realm="TREHAB"'}})
  const k=key()
  const values:string[]=await run([["HGETALL",k]])
  const counts=new Map<string,number>()
  for(let i=0;i<values.length;i+=2)counts.set(values[i],Number(values[i+1]))
  const countries=Array.from(counts.keys()).filter(v=>/^country:[A-Z]{2}:view$/.test(v)).map(v=>v.slice(0,10))
  const table=(rows:string[])=>'<table><tr><th>ช่องทาง</th><th>เปิดหน้า</th><th>คลิกจอง</th><th>LINE อื่น</th><th>เมล</th><th>โทร</th><th>แผนที่</th></tr>'+rows.map(r=>'<tr><th>'+r.replace("country:","")+'</th>'+actions.map(a=>'<td>'+(counts.get(r+":"+a)||0)+'</td>').join("")+'</tr>').join("")+'</table>'
  return new Response('<!doctype html><html lang="th"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TREHAB · สถิติ</title><style>body{font:16px system-ui;color:#06345b;margin:5%}table{border-collapse:collapse}td,th{padding:10px;border-bottom:1px solid #abc;text-align:right}th{background:#ecf7ff}</style><h1>TREHAB · '+k.slice(-7)+'</h1><p>ยอดเปิดหน้าและการคลิก ไม่ใช่จำนวนคนหรือการจองสำเร็จ · แหล่งที่มาของหน้าปัจจุบัน</p>'+table(sources)+'<h2>ประเทศโดยประมาณ</h2>'+table(countries)+'</html>',{headers})
}