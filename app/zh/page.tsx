import VisitorReviews from "../visitor-reviews"
import styles from "../en/visit.module.css"
import {langs,services,line} from "../clinic"

const title = "清莱物理治疗诊所"
const description = "TREHAB 位于泰国清莱市 Ban Hua Fai。持证物理治疗师会评估您的活动能力，并根据日常生活、跑步或重返运动的目标制定康复计划。"
const email = "trehab@welkub.com"
const mail = "mailto:"+email+"?subject=Physiotherapy%20appointment%20in%20Chiang%20Rai"
const directions = "https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7"
const items = "运动损伤康复|跑步评估|手法治疗|冲击波治疗|颈肩腰背痛|上门物理治疗|卒中康复|手法淋巴引流"
export const metadata={title:title+" | TREHAB",description,alternates:{canonical:"/zh",languages:langs},openGraph:{title,description,url:"/zh",locale:"zh_CN"}}

export default function Page(){
  return <main lang="zh" className={styles.visit}>
    <header>
      <a href="/"><img width="150" height="56" src="/assets/trehab-logo-current.svg" alt="TREHAB"/></a>
      <nav aria-label="语言"><a href="/">ไทย</a><a href="/en">English</a><a href="/lo">ລາວ</a><a aria-current="page" href="/zh">中文</a><a href="/ja">日本語</a></nav>
    </header>
    <section className={styles.hero}>
      <div>
        <small>泰国北部 · Ban Hua Fai</small>
        <h1>清莱<span>物理治疗诊所</span></h1>
        <p>旅行途中腰背不舒服，或是受伤后想恢复运动？在 TREHAB，持证物理治疗师会一对一评估您的情况，和您一起制定康复计划。</p>
        <div className={styles.actions}><a href={line}>通过 LINE 预约 ↗</a><a href={mail}>发送邮件</a></div>
        <a href="#visit">查看地图和营业时间 ↓</a>
      </div>
      <figure><img width="780" height="520" src="/assets/manual-therapy.png" alt="物理治疗师正在评估患者的肩部活动"/><figcaption>一对一评估 <span>接待本地居民和游客</span></figcaption></figure>
    </section>
    <section>
      <small>服务项目</small>
      <h2>您需要哪方面的帮助？</h2>
      <p>服务详情（泰语） · <a href={mail}>邮件咨询</a></p>
      <div className={styles.grid}>{items.split("|").map((label,i)=><a key={label} href={"/services/"+services[[1,3,6,0,2,4,5,7][i]][0]}>{label}<span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <VisitorReviews lang="zh"/>
    <section id="visit" className={styles.location}>
      <div>
        <small>到访 TREHAB</small>
        <h2>初次就诊</h2>
        <p>请通过 LINE 或电子邮件 告知您希望恢复的活动、在清莱停留的日期和方便的时间。请穿便于活动的衣服，并携带相关检查报告。预约前请确认费用和时长。</p>
        <a href="/articles/chiang-rai-visitor-guide">英文就诊指南 →</a>
        <dl><dt>周一至周五</dt><dd>16:45 – 21:00</dd><dt>周末及节假日</dt><dd>07:00 – 21:00</dd></dl>
        <div className={styles.actions}><a href={line}>通过 LINE 预约 ↗</a><a href="tel:+66929390919">+66 92 939 0919</a></div>
        <a href={mail}>{email}</a>
      </div>
      <div>
        <iframe title="TREHAB 清莱诊所地图" loading="lazy" src="https://www.google.com/maps?q=%E0%B8%98%E0%B8%A3%E0%B8%B5%E0%B9%81%E0%B8%AE%E0%B8%9B%E0%B8%84%E0%B8%A5%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9A%E0%B8%B3%E0%B8%9A%E0%B8%B1%E0%B8%94%20%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%9D%E0%B8%B2%E0%B8%A2%20%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2&output=embed" />
        <p>泰国清莱府清莱市 Rop Wiang, Ban Hua Fai</p>
        <a href={directions}>打开 Google 地图导航 ↗</a>
      </div>
    </section>
  </main>
}
