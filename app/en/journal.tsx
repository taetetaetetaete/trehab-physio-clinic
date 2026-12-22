import {articles,type TrehabArticle} from "../articles/article-data"
import {care,guides} from "./care"
import {line} from "../clinic"
import v from "./visit.module.css"
import s from "./journal.module.css"

const groups=[
  {id:"planning",name:"Planning your visit",ids:[0,2,3,4,14]},
  {id:"sport",name:"Training & recovery",ids:[5,1,8,9,13]},
  {id:"travel",name:"On the road",ids:[6,7,10,11,12]}
]
const stories=guides.map(g=>articles.find(a=>a.slug===g.slug)!)
function Card({id,lead=false}:{id:number;lead?:boolean}){
  const a=stories[id]
  return <a className={lead?s.lead:s.card} href={"/articles/"+a.slug}>
    <div className={s.photo}><img src={a.image} alt="" width="640" height="400" loading="lazy"/></div>
    <div className={s.copy}><small>{lead?"Start here · ":""}{a.readingTime}</small>
      <h4>{a.title}</h4>{lead&&<p>{a.excerpt}</p>}
      <span>Read guide <b aria-hidden="true">↗</b></span>
    </div>
  </a>
}
export function Journal(){
  return <section id="guides" className={s.journal}>
    <small>Chiang Rai · Travel journal</small><h2>What’s on your itinerary?</h2>
    <nav aria-label="Browse by topic">{groups.map(g=><a key={g.id} href={"#"+g.id}>{g.name} ↓</a>)}</nav>
    {groups.map(g=><div key={g.id} id={g.id} className={s.group}><h3>{g.name}</h3>
      <div className={s.cards}>{g.ids.map((id,i)=><Card key={id} id={id} lead={i===0}/>)}</div>
    </div>)}
    <Booking/>
  </section>
}
function Booking(){
  return <aside className={s.booking}>
    <small>TREHAB · Chiang Rai</small><h3>Only in town for a few days?</h3>
    <p>Send your travel dates and preferred time. Ask us to confirm the fee and available appointments before you set off.</p>
    <a href={line}>Check availability on LINE ↗</a>
    <a href="mailto:trehab@welkub.com?subject=Appointment%20in%20Chiang%20Rai">Ask about fees by email →</a>
    <a href="tel:+66929390919">+66 92 939 0919</a>
    <a href="/en#visit">Hours &amp; directions →</a>
  </aside>
}
export function Story({article:a}:{article:TrehabArticle}){
  const id=guides.findIndex(g=>g.slug===a.slug)
  const group=groups.find(g=>g.ids.includes(id))!
  const service=care.find(c=>c.slug===guides[id].service)!
  const next=group.ids.concat(group.ids).slice(group.ids.indexOf(id)+1,group.ids.indexOf(id)+3)
  return <article className={s.journal}>
    <header><a href="/en"><img width="146" height="55" src="/assets/trehab-logo-current.svg" alt="TREHAB"/></a><a href="/en/tourists#guides">← Travel journal</a></header>
    <div className={s.hero}><div><small>{group.name} · {a.readingTime}</small>
      <h1>{a.title}</h1><p>{a.excerpt}</p>
      <div className={v.actions}><a href="#story">Read the guide ↓</a><a href={line}>Book via LINE ↗</a></div>
    </div><img src={a.image} alt={a.imageAlt} width="720" height="480"/></div>
    <div className={s.body} id="story"><div>
      {a.sections.map((part,i)=><div key={part.heading} className={s.part}>
        <small>0{i+1} / 0{a.sections.length}</small><h2>{part.heading}</h2>
        {part.paragraphs?.map(p=><p key={p}>{p}</p>)}
      </div>)}
      <div className={s.service}><small>At TREHAB</small><h3>{service.name}</h3><p>{service.plan}</p><a href={"/en/services/"+service.slug}>View service details →</a></div>
      <div className={s.sources}><h3>Sources &amp; further reading</h3>
        {a.sources?.map(x=><a key={x.url} href={x.url}>{x.label} ↗</a>)}
        <p>General information only. Please seek individual advice.</p>
      </div>
    </div><Booking/></div>
    <div className={s.group}><h3>More for your trip</h3><div className={s.related}>{next.map(i=><Card id={i} key={i}/>)}</div></div>
    <a href="/en/tourists#guides">Browse all travel guides →</a>
  </article>
}