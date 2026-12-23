import {line} from "../../../clinic"
import v from "../../visit.module.css"
import s from "./trip.module.css"
import Planner from "./planner"

const title="Chiang Rai Longevity Physio Trip | TREHAB Travel Guide"
const description="Plan one to three days in Chiang Rai with a relaxed temple visit, tea country, time to rest and an optional physiotherapy appointment in Ban Hua Fai."
const url="/en/tourists/longevity"
export const metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,locale:"en_US",images:["/assets/trehab-clinic-atmosphere.png"]}}

export default function Page(){
  return <main lang="en" className={v.visit}>
    <header><a href="/en"><img src="/assets/trehab-logo-current.svg" alt="TREHAB" width="146" height="55"/></a><nav><a href="/en/tourists#guides">Travel journal</a><a href="#plan">Itinerary</a><a href="#book">Book a visit</a></nav></header>
    <div className={s.hero}>
      <small>Northern Thailand　 /　 01–03 days</small>
      <h1>Chiang Rai<br/><em>Longevity</em> Physio Trip</h1>
      <p>What would you like to keep doing on every trip? Climbing temple steps, exploring on foot, or simply carrying your own bag? Start with that goal and leave room to rest.</p>
      <a href="#plan">Choose your pace ↓</a>
      <svg viewBox="0 0 1000 145" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#0b747f" d="M0 80L90 44 160 69 270 40 390 95 480 78 520 92 740 28 808 42 924 6 1000 37V145H0Z"/>
        <path fill="#063455" d="M0 64L160 104 230 84 355 118 540 102 620 118 790 56 890 91 1000 49V145H0Z"/>
        <path fill="none" stroke="#8ff8ef" strokeWidth="2" strokeDasharray="6 6" d="M80 110Q160 48 330 98T667 81T930 60"/>
        {[ [80,110],[330,98],[667,81],[930,60] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill="#fff"/>)}
      </svg>
    </div>
    <Planner/>
    <section className={v.location} id="book"><div>
      <small>Optional stop · Ban Hua Fai</small><h2>Make one goal the focus of your visit</h2>
      <p>Tell your physiotherapist which part of the day feels difficult. Ask to practise a movement you can repeat at home and discuss how to adapt it to your routine.</p>
      <p>Mon–Fri 16:45–21:00<br/>Weekends &amp; holidays 07:00–21:00 · Thailand time</p>
      <div className={v.actions}><a href={line}>Check availability on LINE ↗</a><a href="/en#visit">Clinic map</a></div>
      <a href="mailto:trehab@welkub.com">trehab@welkub.com</a>
    </div><figure style={{margin:0}}><img className={s.photo} src="/assets/manual-therapy.png" alt="Physiotherapist assessing shoulder movement" width="620" height="470" loading="lazy"/></figure></section>
    <section><small>Before you set out</small><h2>What’s included?</h2>
      <p>This is a free, self-guided itinerary, not a tour or treatment package. Arrange transport, tickets and clinic visits separately. Check opening times, weather, air quality and access before leaving. Ask TREHAB to confirm the fee, visit length and language support before booking.</p>
      <p><a href="https://www.tourismthailand.org/attraction/singha-park-chiangrai">Tourism Authority of Thailand · Singha Park ↗</a></p>
      <p><a href="/articles/heel-pain-walking-chiang-rai">Heel pain after walking →</a>　 <a href="/en/tourists#guides">All travel guides →</a></p>
    </section>
  </main>
}
