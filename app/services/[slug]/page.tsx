import {notFound} from "next/navigation"
import {services,profiles,therapists,refs,origin} from "../../clinic"
import Guide from "../../guide"
import {findArticle} from "../../articles/article-data"
type Props={params:Promise<{slug:string}>}
const keys=services.map(s=>s[0])
export function generateStaticParams(){return keys.map(slug=>({slug}))}
async function details({params}:Props){
 const {slug}=await params
 const i=keys.indexOf(slug)
 if(i<0)return notFound()
 const title=services[i][1]+" เชียงราย"
 const description=services[i][2]+" · "+services[i][3]
 const path="/services/"+slug
 return {i,path,title,description}
}
export async function generateMetadata(p:Props){const {title,description,path}=await details(p);return {title:title+" | TREHAB เชียงราย",description,alternates:{canonical:path},openGraph:{title,description,url:path}}}
export default async function Page(p:Props){
 const {i,path,title,description}=await details(p)
 const [,name,who,test,plan,q,a,slug,ref]=services[i], article=findArticle(slug)
 const schema={"@type":"Service",name,description,areaServed:"เชียงราย",provider:{"@id":origin+"/#clinic"}}
 const images=["plantar-heel-pain-rehabilitation.jpg","return-to-sport-readiness.jpg","office-syndrome-cover.png","return-to-running.jpg","what-is-physical-therapy.png","exercise-rehabilitation.png","manual-therapy.png","mld-athlete-recovery.jpg"]
 return <Guide title={title} path={path} image={"/assets/"+images[i]} alt={"ภาพประกอบบริการ "+name}>
 <section><h2>เหมาะกับใคร</h2><p>ผู้ที่{who}</p><h2>ครั้งแรกประเมินอะไร</h2><p>{test}</p><h2>แผนการดูแล</h2><p>{plan}</p></section>
 <section><h2>{q}?</h2><p>{a}</p><h2>ระยะเวลาและค่าใช้จ่าย</h2><p>แจ้งเป้าหมายและวันเวลาที่สะดวก ขอให้ทีมยืนยันเวลาที่ต้องเผื่อ ค่าประเมิน และค่าใช้จ่ายเพิ่มเติมก่อนจอง เตรียมผลตรวจหรือข้อจำกัดจากแพทย์ถ้ามี</p><a href="/#physiotherapists">รู้จักนักกายภาพบำบัด</a></section>
 <section><h2>อ่านเพิ่มเติม</h2>{article&&<p><a href={"/articles/"+slug}>{article.title}</a></p>}<a href={refs[+ref][1]}>{refs[+ref][0]}</a></section>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org",url:origin+path,...schema})}}/></Guide>
}