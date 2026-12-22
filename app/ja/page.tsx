import VisitorReviews from "../visitor-reviews"
import styles from "../en/visit.module.css"
import {langs,services,line} from "../clinic"

const title = "チェンライの理学療法クリニック"
const description = "タイ北部チェンライの理学療法クリニック。国家資格を持つ理学療法士が、日常生活やスポーツへの復帰に向けたリハビリをサポートします。"
const email = "trehab@welkub.com"
const mail = "mailto:"+email+"?subject=Physiotherapy%20appointment%20in%20Chiang%20Rai"
const directions = "https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7"
const items = "スポーツ外傷のリハビリ|ランニング動作の評価|徒手療法|体外衝撃波療法|首・肩・腰の痛み|訪問リハビリ|脳卒中後のリハビリ|用手的リンパドレナージ"
export const metadata={title:title+" | TREHAB",description,alternates:{canonical:"/ja",languages:langs},openGraph:{title,description,url:"/ja",locale:"ja_JP"}}

export default function Page(){
  return <main lang="ja" className={styles.visit}>
    <header>
      <a href="/"><img width="150" height="56" src="/assets/trehab-logo-current.svg" alt="TREHAB"/></a>
      <nav aria-label="言語"><a href="/">ไทย</a><a href="/en">English</a><a href="/lo">ລາວ</a><a href="/zh">中文</a><a aria-current="page" href="/ja">日本語</a></nav>
    </header>
    <section className={styles.hero}>
      <div>
        <small>タイ北部 · Ban Hua Fai</small>
        <h1>チェンライの<span>理学療法クリニック</span></h1>
        <p>旅行中に腰が痛くなったり、けがの後にスポーツを再開したいと思ったりしていませんか？ 理学療法士が一対一で動きを確認し、生活に合ったリハビリの計画を一緒に立てます。</p>
        <div className={styles.actions}><a href={line}>LINE で予約 ↗</a><a href={mail}>メールで相談</a></div>
        <a href="#visit">地図と営業時間を見る ↓</a>
      </div>
      <figure><img width="780" height="520" src="/assets/manual-therapy.png" alt="肩の動きを確認する理学療法士"/><figcaption>マンツーマンで対応 <span>お住まいの方も旅行中の方も</span></figcaption></figure>
    </section>
    <section>
      <small>サービス</small>
      <h2>どんなお悩みですか？</h2>
      <p>各サービスの詳細はタイ語です · <a href={mail}>メールで問い合わせる</a></p>
      <div className={styles.grid}>{items.split("|").map((label,i)=><a key={label} href={"/services/"+services[[1,3,6,0,2,4,5,7][i]][0]}>{label}<span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <VisitorReviews lang="ja"/>
    <section id="visit" className={styles.location}>
      <div>
        <small>TREHAB へのアクセス</small>
        <h2>初めての方へ</h2>
        <p>ご希望の日時と滞在期間を LINE またはメールでお知らせください。料金と所要時間はご予約前にご確認ください。当日は動きやすい服装で、検査結果があればお持ちください。</p>
        <a href="/articles/chiang-rai-visitor-guide">旅行者向けガイド（英語） →</a>
        <dl><dt>月〜金</dt><dd>16:45 – 21:00</dd><dt>土・日・祝日</dt><dd>07:00 – 21:00</dd></dl>
        <div className={styles.actions}><a href={line}>LINE で予約 ↗</a><a href="tel:+66929390919">+66 92 939 0919</a></div>
        <a href={mail}>{email}</a>
      </div>
      <div>
        <iframe title="TREHAB チェンライの地図" loading="lazy" src="https://www.google.com/maps?q=%E0%B8%98%E0%B8%A3%E0%B8%B5%E0%B9%81%E0%B8%AE%E0%B8%9B%E0%B8%84%E0%B8%A5%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9A%E0%B8%B3%E0%B8%9A%E0%B8%B1%E0%B8%94%20%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%9D%E0%B8%B2%E0%B8%A2%20%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2&output=embed" />
        <p>タイ・チェンライ県ムアンチェンライ郡 Rop Wiang, Ban Hua Fai</p>
        <a href={directions}>Google マップで経路を見る ↗</a>
      </div>
    </section>
  </main>
}
