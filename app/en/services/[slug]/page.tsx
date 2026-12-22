import {notFound} from "next/navigation"
import {care,guides} from "../../care"
import {line} from "../../../clinic"
import styles from "../../visit.module.css"

type Props={params:Promise<{slug:string}>}
export const generateStaticParams=()=>care.map(({slug})=>({slug}))
export async function generateMetadata({params}:Props){
  const {slug}=await params
  const item=care.find(c=>c.slug===slug)
  if(!item)notFound()
  const title=item.name+" in Chiang Rai | TREHAB"
  const url="/en/services/"+slug
  return {title,description:item.intro,alternates:{canonical:url},openGraph:{title,url,description:item.intro,images:[item.image],locale:"en_US"}}
}
export default async function Page({params}:Props){
  const {slug}=await params
  const item=care.find(c=>c.slug===slug)
  if(!item)notFound()
  const related=guides.filter(g=>g.service===slug)
  return <main lang="en" className={styles.visit}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Service",name:item.name,description:item.intro,areaServed:"Chiang Rai",provider:{"@id":"https://www.trehabphysio.com/#clinic"},url:"https://www.trehabphysio.com/en/services/"+slug})}}/>
    <header><a href="/en">← TREHAB Chiang Rai</a><a href="/en/tourists">Visitor guide</a></header>
    <section className={styles.hero}><div><small>Chiang Rai · Thailand</small><h1>{item.name}</h1><p>{item.intro}</p>
      <div className={styles.actions}><a href={line}>Book via LINE ↗</a><a href="mailto:trehab@welkub.com">Ask about fees</a></div>
      <a href="/en#visit">Opening hours &amp; directions</a></div>
      <figure><img src={item.image} alt="" width="780" height="520"/></figure>
    </section>
    <section><h2>What to expect</h2><p>{item.plan}</p><a href={item.source}>{item.label} ↗</a></section>
    <section><h2>Before your visit</h2>{(related.length?related:guides.slice(0,1)).map(g=><p key={g.slug}><a href={"/articles/"+g.slug}>{g.title} →</a></p>)}<a href={"/services/"+slug}>ภาษาไทย</a></section>
  </main>
}