import VisitorReviews from "../visitor-reviews"
import styles from "./visit.module.css"
import {langs,services,line} from "../clinic"

const title = "Physiotherapy in Chiang Rai"
const description = "Book a one-to-one assessment at TREHAB in Ban Hua Fai, Chiang Rai. Licensed physiotherapists help residents and visitors with pain, sports injuries and recovery."
const email = "trehab@welkub.com"
const mail = "mailto:"+email+"?subject=Physiotherapy%20appointment%20in%20Chiang%20Rai"
const directions = "https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7"
const items = "Sports injury rehabilitation|Running assessments|Manual therapy|Shockwave therapy|Neck and back pain|Home physiotherapy|Stroke rehabilitation|Manual lymphatic drainage"
export const metadata={title:title+" | TREHAB",description,alternates:{canonical:"/en",languages:langs},openGraph:{title,description,url:"/en",locale:"en_US"}}

export default function Page(){
  return <main lang="en" className={styles.visit}>
    <header>
      <a href="/"><img width="150" height="56" src="/assets/trehab-logo-current.svg" alt="TREHAB"/></a>
      <nav aria-label="Language"><a href="/">ไทย</a><a aria-current="page" href="/en">English</a><a href="/lo">ລາວ</a><a href="/zh">中文</a><a href="/ja">日本語</a></nav>
    </header>
    <section className={styles.hero}>
      <div>
        <small>Ban Hua Fai · Northern Thailand</small>
        <h1>Physiotherapy in <span>Chiang Rai</span></h1>
        <p>Back pain on your trip? An injury keeping you off the court? Meet one-to-one with a licensed physiotherapist and leave with a plan that fits your routine.</p>
        <div className={styles.actions}><a href={line}>Book via LINE ↗</a><a href={mail}>Email the clinic</a></div>
        <a href="#visit">View map &amp; opening hours ↓</a>
      </div>
      <figure><img width="780" height="520" src="/assets/manual-therapy.png" alt="Physiotherapist assessing a patient’s shoulder"/><figcaption>One-to-one care <span>For locals &amp; visitors</span></figcaption></figure>
    </section>
    <section>
      <small>Our services</small>
      <h2>What brings you in?</h2>
      <p>Explore our services in Thai, or <a href={mail}>ask us in English</a>.</p>
      <div className={styles.grid}>{items.split("|").map((label,i)=><a key={label} href={"/services/"+services[[1,3,6,0,2,4,5,7][i]][0]}>{label}<span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <VisitorReviews lang="en"/>
    <section id="visit" className={styles.location}>
      <div>
        <small>Visit TREHAB</small>
        <h2>Plan your first visit</h2>
        <p>Send your preferred date and time. Ask us to confirm the fee and session length before you book. Wear comfortable clothes and bring any relevant reports.</p>
        <a href="/articles/chiang-rai-visitor-guide">Read the visitor guide →</a>
        <dl><dt>Monday – Friday</dt><dd>16:45 – 21:00</dd><dt>Weekends &amp; holidays</dt><dd>07:00 – 21:00</dd></dl>
        <div className={styles.actions}><a href={line}>Book via LINE ↗</a><a href="tel:+66929390919">+66 92 939 0919</a></div>
        <a href={mail}>{email}</a>
      </div>
      <div>
        <iframe title="TREHAB Physiotherapy Clinic, Chiang Rai" loading="lazy" src="https://www.google.com/maps?q=%E0%B8%98%E0%B8%A3%E0%B8%B5%E0%B9%81%E0%B8%AE%E0%B8%9B%E0%B8%84%E0%B8%A5%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9A%E0%B8%B3%E0%B8%9A%E0%B8%B1%E0%B8%94%20%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%9D%E0%B8%B2%E0%B8%A2%20%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2&output=embed" />
        <p>Ban Hua Fai, Rop Wiang, Mueang Chiang Rai</p>
        <a href={directions}>Get directions on Google Maps ↗</a>
      </div>
    </section>
  </main>
}
