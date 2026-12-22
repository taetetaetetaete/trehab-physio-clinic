import styles from "./en/visit.module.css"

const url = "https://maps.app.goo.gl/GCwkegB9NXeTwe667"
const authors = ["NS","N0","KT"]
const translations = {
  en: ["What our patients say", "Selected 5-star reviews · Translated excerpts from Thai", "Read reviews on Google Maps",
    "The clinic was very clean. Everything was explained clearly, so I could follow the advice at home.",
    "The price was reasonable. It was easy to talk to the practitioner, and the explanations were clear.",
    "Great service and attention to detail."],
  zh: ["听听大家怎么说", "精选五星评价 · 节选自泰语原文并翻译", "在 Google 地图上查看评价",
    "诊所很干净，讲解也很详细，回家后自己就能照着做。",
    "价格合理，沟通起来很轻松，讲得也很容易懂。",
    "服务很好，很关注患者的细节。"],
  lo: ["ສຽງຈາກຜູ້ມາໃຊ້ບໍລິການ", "ຄັດຈາກຣີວິວ 5 ດາວ · ແປບາງສ່ວນຈາກພາສາໄທ", "ອ່ານຣີວິວໃນ Google Maps",
    "ຄລີນິກສະອາດ ອະທິບາຍລະອຽດດີ ກັບໄປເຮືອນແລ້ວກໍເຮັດຕາມເອງໄດ້.",
    "ລາຄາເປັນກັນເອງ ລົມນຳງ່າຍ ແລະ ອະທິບາຍເຂົ້າໃຈງ່າຍ.",
    "ບໍລິການດີ ເອົາໃຈໃສ່ລາຍລະອຽດຂອງຄົນເຈັບ."],
  ja: ["ご利用者の声", "星5の口コミから抜粋・タイ語から翻訳", "Google マップで口コミを見る",
    "清潔なクリニックです。丁寧に説明してもらえたので、家でも自分で実践できました。",
    "料金は手頃で、気軽に話せて、説明もわかりやすかったです。",
    "対応がよく、細かいところまで気を配ってくれました。"]
}

export default function VisitorReviews({lang}:{lang:keyof typeof translations}){
  const [title,note,link,...quotes] = translations[lang]
  return <section id="reviews">
    <small>Google Maps</small>
    <h2>{title}</h2>
    <p>{note}</p>
    <div className={styles.reviews}>{quotes.map((quote,i)=>
      <article key={authors[i]}>
        <strong aria-label="5 / 5" role="img">★★★★★</strong>
        <p>“{quote}”</p>
        <b>{authors[i]} · Google Maps</b>
      </article>
    )}</div>
    <a href={url}>{link} ↗</a>
  </section>
}