import {line} from "../../../clinic"
import v from "../../visit.module.css"
import s from "./trip.module.css"
import Planner from "./planner"

const title="Chiang Rai Longevity Travel Guide | Physiotherapy & MLD"
const description="Plan a 1–3 day Chiang Rai trip with walking breaks, strength and balance tips, and a guide to manual lymphatic drainage (MLD) at TREHAB Physiotherapy Clinic."
const url="/en/tourists/longevity"
export const metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"en_US",images:["/assets/chiangrai-city-0.jpg"]}}

const stops = [
  ["Wat Rong Khun","The White Temple","Go early and take a moment by the water. Look for the tiny mirrored details in the white facade before moving on."],
  ["Chiang Rai Clock Tower","Golden hour in town","Pick a spot on the pavement near the golden clock tower. Watch the colour of the metal change as the light fades."],
  ["Chiang Rai Night Bazaar","Dinner at the Night Bazaar","Near Bus Terminal 1, browse the food stalls before deciding. Share a few small plates and leave time to linger at the tables."],
  ["Singha Park Chiang Rai","An afternoon in tea country","Look for the golden lion, then choose one viewpoint. Ask at the visitor centre about transport if you’d rather keep the walk short."],
  ["Khao soi","A bowl of khao soi","Try the soft noodles first, then stir in the crispy ones. Add lime and pickled greens a little at a time. Photo: a serving in Bangkok."],
  ["Wat Rong Suea Ten","A quieter moment at the Blue Temple","Leave your camera in your bag for a minute and take in the deep blues and gold. Choose a quiet spot without blocking worshippers."]
]
const credits=["https://commons.wikimedia.org/wiki/File%3AWat_Rong_Khun_%2849713265668%29.jpg","https://commons.wikimedia.org/wiki/File%3AChiang_Rai_Clock_Tower.JPG","https://commons.wikimedia.org/wiki/File%3AChiang_Rai_night_market.JPG","https://commons.wikimedia.org/wiki/File%3ASingha_Park_Chiang_Rai.jpg","https://commons.wikimedia.org/wiki/File%3AKhao_soi_-_Bangkok_-_2017-05-07_%28001%29.jpg","https://commons.wikimedia.org/wiki/File%3AChiang_Rai%2C_Thailand_%2849725225437%29.jpg"]
function Place({id}:{id:number}){
  const [place,title,copy]=stops[id]
  return <article>
    <img src={"/assets/chiangrai-city-"+id+".jpg"} width="800" height="540" alt={place} loading="lazy"/>
    <div><small>{place}</small><h3>{title}</h3><p>{copy}</p>
    <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place+", Chiang Rai, Thailand")}>{id===4?"Find khao soi nearby":"Open in Google Maps"} ↗</a></div>
  </article>
}

export default function Page(){
  return <main lang="en" className={v.visit}>
    <header><a href="/en"><img src="/assets/trehab-logo-current.svg" alt="TREHAB" width="146" height="55"/></a><nav><a href="/en/tourists#guides">Travel journal</a><a href="#plan">Itinerary</a><a href="#book">Book a visit</a></nav></header>
    <div className={s.city}>
      <img src="/assets/chiangrai-city-0.jpg" alt="Wat Rong Khun, Chiang Rai" fetchPriority="high" width="960" height="640"/>
      <div><small>TREHAB　 /　 PHYSIOTHERAPY &amp; TRAVEL</small>
      <h1>Chiang Rai<br/><em>Longevity Trip</em></h1>
      <p>What would you love to still be doing ten years from now? Walking a night market, exploring temples or taking the long way home? Build your trip around that movement.</p>
      <a href="#plan">Map my trip ↓</a></div>
    </div>
    <nav className={s.shortcuts} aria-label="Wellness guide"><a href="#plan">Plan your route ↓</a><a href="#mld">Manual lymphatic drainage ↓</a><a href="#book">Meet a physiotherapist ↓</a></nav>
    <section className={s.intro}><small>Active ageing · The TREHAB approach</small>
      <h2>Keep doing the things you travel for.</h2>
      <p>Here, longevity means staying able to move independently as you age. A market stroll puts endurance to work. Temple steps call for strength and balance. Choose a comfortable pace, leave time for lunch and notice which parts of the day you’d like to make easier.</p>
    </section>
    <Planner/>
    <section id="mld" className={s.mld}>
      <img src="/assets/mld-athlete-recovery.jpg" alt="Illustration of hands-on lymphatic drainage care" width="680" height="510" loading="lazy"/>
      <div><small>Ask a physiotherapist · Chiang Rai</small>
        <h2>Manual lymphatic drainage</h2>
        <h3>Is it right for your trip?</h3>
        <p>Manual lymphatic drainage (MLD) uses gentle, rhythmic movements on the skin to help redirect lymph fluid. For some people with lymphoedema, it can be part of a plan that also includes movement, skin care and compression.</p>
        <p>Tired legs after sightseeing don’t automatically mean you need MLD. It’s not a detox or a way to extend lifespan.</p>
        <h3>What happens at TREHAB?</h3>
        <p>Tell us when the swelling began and whether you have a diagnosis or a care plan. We’ll discuss your travel schedule, medical history and recent surgery before deciding whether MLD is appropriate.</p>
        <a href="/en/services/lymphatic-drainage">Explore MLD at TREHAB →</a>
      </div>
      <aside><strong>New swelling after a flight or long drive?</strong> Seek urgent medical assessment for new swelling in one leg, especially with pain or warmth. Don’t book a massage first. Chest pain or difficulty breathing needs emergency care immediately.</aside>
      <div className={v.actions}><a href={line}>Ask about an MLD assessment ↗</a><a href="mailto:trehab@welkub.com?subject=MLD%20assessment%20in%20Chiang%20Rai">Check fees by email</a></div>
    </section>
    <nav className={s.shortcuts} aria-label="City guide"><a href="#explore">01　See</a><a href="#eat">02　Eat</a><a href="#rest">03　Unwind</a><a href="#book">04　TREHAB</a></nav>
    {[
      {id:"explore",label:"01 / Explore",name:"White by day, gold at dusk",pair:[0,1]},
      {id:"eat",label:"02 / Eat local",name:"From noodle shops to night stalls",pair:[4,2]},
      {id:"rest",label:"03 / Unwind",name:"Leave an afternoon open",pair:[3,5]}
    ].map(g=><section key={g.id} id={g.id} className={s.chapter}><small>{g.label}</small><h2>{g.name}</h2>
      <div className={s.places}>{g.pair.map(id=><Place key={id} id={id}/>)}</div></section>)}
    <section className={v.location} id="book"><div>
      <small>04 / TREHAB Physiotherapy Clinic · Ban Hua Fai</small><h2>Is pain changing your plans?</h2>
      <p>If your heel hurts on a market walk or stairs bother your knee, tell us what you want to do next. A licensed physiotherapist can assess your movement and help you plan the rest of your trip.</p>
      <p>Mon–Fri 16:45–21:00<br/>Weekends &amp; holidays 07:00–21:00 · Thailand time</p>
      <div className={v.actions}><a href={line}>Check availability on LINE ↗</a><a href="/en#visit">Clinic map</a></div>
      <a href="mailto:trehab@welkub.com">trehab@welkub.com</a>
    </div><figure style={{margin:0}}><img className={s.photo} src="/assets/manual-therapy.png" alt="Physiotherapist assessing shoulder movement" width="620" height="470" loading="lazy"/></figure></section>
    <section><small>Before you set out</small><h2>What’s included?</h2>
      <p>This is a free, self-guided itinerary, not a tour or treatment package. Arrange transport, tickets and clinic visits separately. Check opening times, weather, air quality and access before leaving. Ask TREHAB to confirm the fee, visit length and language support before booking.</p>
      <p><a href="https://www.tourismthailand.org/attraction/singha-park-chiangrai">Tourism Authority of Thailand · Singha Park ↗</a></p>
      <p><a href="/articles/heel-pain-walking-chiang-rai">Heel pain after walking →</a>　 <a href="/en/tourists#guides">All travel guides →</a></p>
    </section>
    <div className={s.credits}><h3>Health references</h3>
      <p><a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity">WHO · Physical activity</a> · <a href="https://www.nhs.uk/conditions/lymphoedema/treatment/">NHS · Lymphoedema treatment</a> · <a href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS · Blood clots and travel</a></p>
    </div>
    <details className={s.credits}><summary>Photography &amp; credits</summary>
      {credits.map((url,i)=><p key={url}><a href={url}>{stops[i][0]}</a> · {["Nina R","Roundtheworld","© BrokenSphere / Wikimedia Commons","Spaway","Iudexvivorum","Nina R"][i]} · {i===0||i===5?<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>:i===2?<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>:i===1?"Public domain":"CC0"}</p>)}
      <p>Wikimedia Commons photographs resized and cropped for display.</p>
    </details>
  </main>
}
