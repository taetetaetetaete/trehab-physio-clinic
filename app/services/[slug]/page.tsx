import {notFound} from "next/navigation"
import {services,line,origin} from "../../clinic"
import {MessageCircle,Phone,MapPin,ClipboardCheck,Activity,Goal,BookOpen,Clock} from "lucide-react"
import "./detail.css"
const copy=[
  [
    "Shockwave Therapy",
    "เจ็บส้นเท้าตั้งแต่ก้าวแรกตอนเช้า? มาคุยกันว่าช็อคเวฟเหมาะกับคุณไหม และควรฝึกรับน้ำหนักอย่างไรให้เดินได้ตามเป้าหมาย",
    "เดินได้นานแค่ไหนก่อนเริ่มเจ็บ และเช้าวันถัดไปรู้สึกอย่างไร",
    "NICE ระบุว่าผลการศึกษาช็อคเวฟในผู้ที่มีอาการรองช้ำเรื้อรังและไม่ตอบสนองต่อการรักษาเดิมยังไม่สม่ำเสมอ จึงควรชั่งประโยชน์และข้อจำกัดก่อนเลือกทำ",
    "NICE · HTG200 — Shockwave therapy for refractory plantar fasciitis",
    "https://www.nice.org.uk/guidance/htg200/resources/extracorporeal-shockwave-therapy-for-refractory-plantar-fasciitis-pdf-1809589630824133#page=4"
  ],
  [
    "Sports Rehabilitation",
    "จากซ้อมเบา ๆ ไปจนถึงวันแข่ง เราช่วยคุณวางแผนกลับลงสนามตามจังหวะและแรงที่กีฬาของคุณต้องใช้",
    "ทำท่าเฉพาะกีฬาได้มั่นใจแค่ไหน และตอบสนองอย่างไรหลังซ้อม",
    "ฉันทามติที่เบิร์นแยกการกลับมาร่วมกิจกรรม การกลับไปเล่นกีฬา และการกลับสู่ระดับผลงานเดิมออกจากกัน แต่ละช่วงจึงมีเป้าหมายต่างกัน",
    "Bern consensus · Return to sport",
    "https://pubmed.ncbi.nlm.nih.gov/27226389/"
  ],
  [
    "Office Syndrome",
    "คอตึงทุกบ่าย หรือปวดหลังเมื่อจบประชุมยาว? ลองหาวิธีจัดโต๊ะและฝึกกล้ามเนื้อที่เข้ากับวันทำงานจริงของคุณ",
    "ช่วงเวลาที่เริ่มล้าและความสะดวกเมื่อหันคอระหว่างทำงาน",
    "งานทบทวนนี้ศึกษาการฝึกในคนทำงานสำนักงานที่ปวดคอโดยไม่พบสาเหตุจำเพาะ ไม่ได้ครอบคลุมทุกอาการที่ร้าวลงแขน",
    "Exercise therapy for office workers with neck pain",
    "https://pubmed.ncbi.nlm.nih.gov/21237409/"
  ],
  [
    "Running Rehabilitation",
    "ถ้ากิโลเมตรเดิมทำให้เจ็บซ้ำ ลองนำบันทึกการวิ่งมาให้เราช่วยดูว่าควรเริ่มปรับระยะ ความเร็ว หรือการฝึกกำลังก่อน",
    "ระยะที่วิ่งสบายและอาการในเช้าหลังซ้อม ก่อนเพิ่มความหนักครั้งต่อไป",
    "บทความทบทวนเรื่อง IT band ในนักวิ่งพิจารณาทั้งกลไกการเคลื่อนไหวและการฝึก เหมาะสำหรับอ่านต่อเมื่อมีอาการข้างเข่า",
    "Iliotibial band syndrome in runners",
    "https://pubmed.ncbi.nlm.nih.gov/26616177/"
  ],
  [
    "Home Physiotherapy",
    "เมื่อการเดินทางเป็นอุปสรรค ให้เราไปประเมินที่บ้าน ฝึกกับเตียง เก้าอี้ และทางเดินที่ใช้ทุกวัน พร้อมให้ผู้ดูแลได้ลองทำด้วย",
    "ระดับความช่วยเหลือที่ต้องใช้เมื่อลุกจากเตียงหรือเดินไปห้องน้ำ",
    "สำหรับครอบครัวผู้ป่วยหลอดเลือดสมอง NICE แนะนำให้ฝึกทักษะการดูแลแก่ผู้ที่พร้อมช่วยเหลือ เช่น การช่วยเคลื่อนย้ายตัว",
    "NICE · NG236 — Stroke rehabilitation in adults",
    "https://www.nice.org.uk/guidance/ng236/resources/stroke-rehabilitation-in-adults-pdf-66143899492549#page=8"
  ],
  [
    "Stroke Rehabilitation & IMC",
    "จากลุกนั่งเองไปจนถึงเดินในบ้าน เราชวนผู้ป่วยและครอบครัวเลือกเป้าหมายแรกหลังออกจากโรงพยาบาลด้วยกัน",
    "จำนวนกิจกรรมที่ทำได้เองและจุดที่ยังต้องให้คนในบ้านช่วย",
    "แนวทาง NICE ครอบคลุมการฟื้นฟูหลังโรคหลอดเลือดสมอง รวมถึงการมีส่วนร่วมของครอบครัว ไม่ใช่แนวทางสำหรับผู้ป่วย IMC ทุกโรค",
    "NICE · NG236 — Stroke rehabilitation in adults",
    "https://www.nice.org.uk/guidance/ng236/resources/stroke-rehabilitation-in-adults-pdf-66143899492549#page=8"
  ],
  [
    "Manual Therapy",
    "เอื้อมหยิบของหรือใส่เสื้อแล้วติดขัด? เราเริ่มจากท่าที่คุณอยากทำให้คล่องขึ้น เลือกเทคนิคด้วยมือ แล้วฝึกขยับต่อด้วยตัวเอง",
    "เปรียบเทียบการเอื้อม หันตัว หรือทำกิจกรรมที่เลือกไว้ก่อนและหลังดูแล",
    "สำหรับอาการปวดหลังส่วนล่าง NICE แนะนำให้พิจารณาหัตถบำบัดร่วมกับการออกกำลังกาย ข้อแนะนำนี้ไม่ได้หมายถึงการดัดข้อทุกคน",
    "NICE · NG59 — Low back pain and sciatica",
    "https://www.nice.org.uk/guidance/ng59/resources/low-back-pain-and-sciatica-in-over-16s-assessment-and-management-pdf-1837521693637#page=7"
  ],
  [
    "Manual Lymphatic Drainage",
    "อยากรู้ว่าอาการบวมของคุณเหมาะกับการนวดระบายน้ำเหลืองไหม? เริ่มจากการประเมินสาเหตุและความปลอดภัย ก่อนเลือกวิธีดูแลที่ทำต่อได้ที่บ้าน",
    "ติดตามความตึงของผิว อาการบวม และความคล่องตัวในการใช้งานแขนหรือขา",
    "NHS อธิบายว่าการนวดระบายน้ำเหลืองเป็นส่วนหนึ่งของการดูแลภาวะบวมน้ำเหลือง ร่วมกับการดูแลผิว การเคลื่อนไหว และการใช้แรงรัดตามข้อบ่งชี้",
    "NHS · Lymphoedema treatment",
    "https://www.nhs.uk/conditions/lymphoedema/treatment/"
  ]
]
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
export async function generateMetadata(p:Props){const {title,description,path}=await details(p);return {title:title+" | TREHAB",description,alternates:{canonical:path},openGraph:{title,description,url:path}}}
export default async function Page(p:Props){
 const {i,path,title,description}=await details(p)
 const [,name,who,test,plan,q,a,slug]=services[i], article=findArticle(slug)
 const schema={"@type":"Service",name,description,areaServed:"เชียงราย",provider:{"@id":origin+"/#clinic"}}
 const images=["plantar-heel-pain-rehabilitation.jpg","return-to-sport-readiness.jpg","office-syndrome-cover.png","return-to-running.jpg","what-is-physical-therapy.png","exercise-rehabilitation.png","manual-therapy.png","mld-athlete-recovery.jpg"]
 const [en,lead,goal,evidence,label,url]=copy[i]
 const thai=name.split(" (")[0]
 const crumbs={"@type":"BreadcrumbList",itemListElement:["TREHAB","บริการ",name].map((n,j)=>({"@type":"ListItem",name:n,position:j+1,item:origin+["/","/#services",path][j]}))}
 const actions=<div className="trehab-book"><a href={line}><MessageCircle/>จองคิวผ่าน LINE</a><a href="tel:0929390919"><Phone/>092-939-0919</a></div>
 return <main className="trehab-detail">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{...schema,url:origin+path},crumbs]})}}/>
 <header className="shell"><a href="/"><img src="/assets/trehab-logo-current.svg" alt="TREHAB หน้าแรก" width="146" height="55"/></a><nav><a href="/#services">บริการทั้งหมด</a><a href="/articles">บทความ</a><a href="/#contact">ติดต่อ</a></nav></header>
 <div className="trehab-feature"><div className="shell">
 <div><small><MapPin/>TREHAB · เชียงราย</small><h1>{thai}</h1><strong lang="en">{en}</strong><p>{lead}</p>{actions}<a className="trehab-team-link" href="/#physiotherapists">รู้จักนักกายภาพบำบัดที่ดูแลคุณ</a></div>
 <figure><img src={"/assets/"+images[i]} alt={"ภาพประกอบบริการ "+name} fetchPriority="high"/></figure>
 </div></div>
 <div className="shell trehab-reading"><article>
 <small>PERSONAL CARE</small><h2>บริการนี้เหมาะกับใคร?</h2><p>เหมาะสำหรับผู้ที่{who}</p>
 {(i===5||i===7)&&<aside><b>{q}?</b><p>{a}</p></aside>}
 <h2>จากการประเมินถึงการติดตามผล</h2>
 {([ [ClipboardCheck,"ประเมินครั้งแรก",test],[Activity,"วางแผนร่วมกัน",plan],[Goal,"ติดตามสิ่งที่เปลี่ยนไป",goal] ] as const).map(([Icon,h,t])=><div className="trehab-phase" key={h}><Icon/><div><h3>{h}</h3><p>{t}</p></div></div>)}
 <h2>ก่อนตัดสินใจนัดหมาย</h2>
 {i!==5&&i!==7&&<details open><summary>{q}?</summary><p>{a}</p></details>}
 <details><summary>ต้องเตรียมอะไรบ้าง?</summary><p>สวมเสื้อผ้าที่เคลื่อนไหวสะดวก เตรียมผลตรวจเดิม รายการยา และคำแนะนำจากแพทย์ถ้ามี เลือกกิจกรรมหนึ่งอย่างที่อยากกลับไปทำเพื่อคุยกับนักกายภาพบำบัด</p></details>
 <details><summary>ใช้เวลาเท่าไหร่และมีค่าใช้จ่ายอะไรบ้าง?</summary><p>เวลาและค่าใช้จ่ายขึ้นกับวิธีดูแล แจ้งชื่อบริการ “{thai}” และช่วงเวลาที่สะดวกทาง LINE เพื่อสอบถามค่าประเมิน ค่าบริการเพิ่มเติม และเวลาที่ต้องเผื่อก่อนยืนยันนัด</p></details>
 <aside><small><BookOpen/>หลักฐานประกอบการตัดสินใจ</small><p>{evidence}</p><a href={url} target="_blank" rel="noreferrer">{label}</a></aside>
 {article&&<a className="trehab-story" href={"/articles/"+slug}><img src={article.image} alt="" loading="lazy"/><div><small>TREHAB JOURNAL</small><h3>{article.title}</h3></div></a>}
 </article>
 <div><section><small>VISIT TREHAB</small><h2>{i===4?"สอบถามคิวเยี่ยมบ้าน":"นัดประเมินครั้งแรก"}</h2><p>ส่งชื่อบริการและวันที่สะดวก ทีมคลินิกจะช่วยเช็กคิวและแจ้งค่าใช้จ่ายก่อนยืนยันนัด</p>{actions}<h3><Clock/>เวลาทำการ</h3><p>จันทร์–ศุกร์ 16:45–21:00 น.<br/>เสาร์–อาทิตย์และวันหยุด 07:00–21:00 น.</p><a href="https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7"><MapPin/>เปิดแผนที่คลินิกบ้านหัวฝาย</a></section></div>
 </div></main>
}
