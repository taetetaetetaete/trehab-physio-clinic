import {line,origin} from "./clinic"
export default function Guide({title,path,children,image,alt}:{title:string,path:string,children:React.ReactNode,image:string,alt:string}){
 const crumbs={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:["TREHAB",title].map((name,i)=>({"@type":"ListItem",name,position:i+1,item:origin+(i?path:"/")}))}
 return <main className="shell trehab-directory">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(crumbs)}}/>
 <header><a href="/"><img width="155" src="/assets/trehab-logo-current.svg" alt="TREHAB หน้าแรก"/></a><a href="/articles">บทความ</a><a href="/#contact">ติดต่อ</a></header>
 <p className="section-kicker">TREHAB · CHIANG RAI</p><h1>{title}</h1>
 <img src={image} width={path.startsWith("/team")?340:780} height={340} alt={alt}/>
 {children}
 <footer><a href={line}>นัดหมายผ่าน LINE</a><a href="tel:0929390919">092-939-0919</a><a href="https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7">บ้านหัวฝาย · เปิดแผนที่</a><br/>จันทร์–ศุกร์ 16:45–21:00 น. · เสาร์–อาทิตย์และวันหยุด 07:00–21:00 น.</footer></main>
}