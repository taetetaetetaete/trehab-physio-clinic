import {notFound} from "next/navigation"
import {services,profiles,therapists,refs,origin} from "../../clinic"
import Guide from "../../guide"
import {findArticle} from "../../articles/article-data"
type Props={params:Promise<{slug:string}>}
const keys=profiles
export function generateStaticParams(){return keys.map(slug=>({slug}))}
async function details({params}:Props){
 const {slug}=await params
 const i=keys.indexOf(slug)
 if(i<0)return notFound()
 const title=therapists[i].name+" · นักกายภาพบำบัด"
 const description=therapists[i].education.join(" · ")
 const path="/team/"+slug
 return {i,path,title,description}
}
export async function generateMetadata(p:Props){const {title,description,path}=await details(p);return {title:title+" | TREHAB เชียงราย",description,alternates:{canonical:path},openGraph:{title,description,url:path}}}
export default async function Page(p:Props){
 const {i,path,title,description}=await details(p)
 const t=therapists[i]
 const schema={"@type":"Person",name:t.name,jobTitle:"นักกายภาพบำบัด",identifier:t.license,image:origin+t.image,worksFor:{"@id":origin+"/#clinic"}}
 return <Guide title={title} path={path} image={t.image} alt={t.alt}>
 <section><h2>ใบอนุญาตประกอบวิชาชีพ {t.license}</h2><ul>{t.education.map(e=><li key={e}>{e}</li>)}</ul><p>ต้องการนัดกับ{t.name} แจ้งชื่อผู้ให้บริการและช่วงเวลาที่สะดวกผ่าน LINE แล้วรอการยืนยันจากคลินิก</p><a href="/#physiotherapists">ดูทีมและเวลาปฏิบัติงาน</a></section>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org",url:origin+path,...schema})}}/></Guide>
}