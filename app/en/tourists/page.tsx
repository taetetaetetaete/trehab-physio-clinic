import {Journal} from "../journal"
import trip from "./longevity/trip.module.css"
import {line} from "../../clinic"
import styles from "../visit.module.css"
const title="Physiotherapy for Tourists in Chiang Rai | TREHAB"
const description="Visiting Chiang Rai? Check clinic hours, request fees, find directions and plan physiotherapy around travel, hiking or Muay Thai training."
export const metadata={title,description,alternates:{canonical:"/en/tourists"},openGraph:{title,description,url:"/en/tourists",locale:"en_US",images:["/assets/trehab-clinic-atmosphere.png"]}}
export default function Page(){
  return <main lang="en" className={styles.visit}>
    <header><a href="/en">← TREHAB Chiang Rai</a><nav><a href="/en#services">Services</a><a href="#guides">Travel guides</a><a href="/en#visit">Map</a></nav></header>
    <section className={styles.hero}><div><small>Travellers · Athletes · Expats</small><h1>Physiotherapy for tourists in <span>Chiang Rai</span></h1>
    <p>Only here for a few days? Tell us when you leave and what you want to get back to. We’ll help you plan a visit around your trip.</p>
    <div className={styles.actions}><a href={line}>Check availability on LINE ↗</a><a href="mailto:trehab@welkub.com?subject=Chiang%20Rai%20appointment">Email the clinic</a></div>
    <a href="tel:+66929390919">+66 92 939 0919</a></div>
    <figure><img src="/assets/trehab-clinic-atmosphere.png" alt="Clinic interior illustration" width="780" height="520"/></figure></section>
    <section className={styles.location}><div><small>Ban Hua Fai · Rop Wiang</small><h2>Plan your appointment</h2>
    <p>Monday–Friday: 16:45–21:00<br/>Weekends &amp; holidays: 07:00–21:00<br/>Local time in Thailand. Please wait for confirmation.</p>
    <a href="https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7">Show your driver the map pin ↗</a></div>
    <div><h3>Can I book in English?</h3><p>Send your request in English to <a href="mailto:trehab@welkub.com">trehab@welkub.com</a>. Confirm language support for your appointment.</p>
    <h3>How much time and money should I allow?</h3><p>Ask for the total fee in baht, session length and payment options. If claiming travel insurance, check documentation with your insurer and the clinic before booking.</p></div></section>
    <a className={trip.feature} href="/en/tourists/longevity">
      <span>CHIANG RAI  /  FIELD GUIDE 01</span>
      <strong>Longevity Physio Trip</strong>
      <span>One, two or three days · Build your itinerary ↗</span>
    </a>
    <Journal/>
  </main>
}
