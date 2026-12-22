import VisitorReviews from "../visitor-reviews"
import styles from "../en/visit.module.css"
import {langs,services,line} from "../clinic"

const title = "ຄລີນິກກາຍະພາບບຳບັດ ຊຽງຮາຍ"
const description = "TREHAB ຢູ່ບ້ານຫົວຝາຍ ເມືອງຊຽງຮາຍ. ນັກກາຍະພາບບຳບັດທີ່ມີໃບອະນຸຍາດຈະປະເມີນການເຄື່ອນໄຫວ ແລະ ວາງແຜນຟື້ນຟູຕາມເປົ້າໝາຍຂອງທ່ານ."
const email = "trehab@welkub.com"
const mail = "mailto:"+email+"?subject=Physiotherapy%20appointment%20in%20Chiang%20Rai"
const directions = "https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7"
const items = "ຟື້ນຟູການບາດເຈັບຈາກກິລາ|ປະເມີນການແລ່ນ|ບຳບັດດ້ວຍມື|ບຳບັດດ້ວຍຄື້ນກະແທກ|ເຈັບຄໍ ແລະ ຫຼັງ|ກາຍະພາບບຳບັດຢູ່ເຮືອນ|ຟື້ນຟູຫຼັງພະຍາດເສັ້ນເລືອດສະໝອງ|ນວດລະບາຍນ້ຳເຫຼືອງ"
export const metadata={title:title+" | TREHAB",description,alternates:{canonical:"/lo",languages:langs},openGraph:{title,description,url:"/lo",locale:"lo_LA"}}

export default function Page(){
  return <main lang="lo" className={styles.visit}>
    <header>
      <a href="/"><img width="150" height="56" src="/assets/trehab-logo-current.svg" alt="TREHAB"/></a>
      <nav aria-label="ພາສາ"><a href="/">ไทย</a><a href="/en">English</a><a aria-current="page" href="/lo">ລາວ</a><a href="/zh">中文</a><a href="/ja">日本語</a></nav>
    </header>
    <section className={styles.hero}>
      <div>
        <small>ບ້ານຫົວຝາຍ · ພາກເໜືອຂອງໄທ</small>
        <h1>ຄລີນິກກາຍະພາບບຳບັດ <span>ຊຽງຮາຍ</span></h1>
        <p>ເຈັບຫຼັງຕອນເດີນທາງ ຫຼື ຢາກກັບໄປຫຼິ້ນກິລາຫຼັງບາດເຈັບ? ນັກກາຍະພາບບຳບັດທີ່ມີໃບອະນຸຍາດຈະປະເມີນອາການ ແລະ ວາງແຜນຟື້ນຟູຮ່ວມກັບທ່ານ.</p>
        <div className={styles.actions}><a href={line}>ນັດໝາຍຜ່ານ LINE ↗</a><a href={mail}>ສົ່ງອີເມວ</a></div>
        <a href="#visit">ເບິ່ງແຜນທີ່ ແລະ ເວລາເປີດ ↓</a>
      </div>
      <figure><img width="780" height="520" src="/assets/manual-therapy.png" alt="ນັກກາຍະພາບບຳບັດກຳລັງກວດບ່າຂອງຄົນເຈັບ"/><figcaption>ດູແລແບບຕົວຕໍ່ຕົວ <span>ສຳລັບຄົນໃນພື້ນທີ່ ແລະ ນັກທ່ອງທ່ຽວ</span></figcaption></figure>
    </section>
    <section>
      <small>ບໍລິການຂອງພວກເຮົາ</small>
      <h2>ຢາກໃຫ້ເຮົາຊ່ວຍດ້ານໃດ?</h2>
      <p>ລາຍລະອຽດບໍລິການ (ພາສາໄທ) · <a href={mail}>ສອບຖາມທາງອີເມວ</a></p>
      <div className={styles.grid}>{items.split("|").map((label,i)=><a key={label} href={"/services/"+services[[1,3,6,0,2,4,5,7][i]][0]}>{label}<span aria-hidden="true">↗</span></a>)}</div>
    </section>
    <VisitorReviews lang="lo"/>
    <section id="visit" className={styles.location}>
      <div>
        <small>ມາທີ່ TREHAB</small>
        <h2>ການນັດໝາຍຄັ້ງທຳອິດ</h2>
        <p>ແຈ້ງກິດຈະກຳທີ່ຢາກກັບໄປເຮັດ ແລະ ເວລາທີ່ສະດວກຜ່ານ LINE ຫຼື ອີເມວ. ກະລຸນາຢືນຢັນຄ່າບໍລິການ ແລະ ໄລຍະເວລາກ່ອນນັດ. ໃສ່ເສື້ອຜ້າທີ່ເຄື່ອນໄຫວສະດວກ.</p>
        <a href="/articles/chiang-rai-visitor-guide">ຄູ່ມືພາສາອັງກິດ →</a>
        <dl><dt>ຈັນ–ສຸກ</dt><dd>16:45 – 21:00</dd><dt>ເສົາ–ອາທິດ ແລະ ວັນພັກ</dt><dd>07:00 – 21:00</dd></dl>
        <div className={styles.actions}><a href={line}>ນັດໝາຍຜ່ານ LINE ↗</a><a href="tel:+66929390919">+66 92 939 0919</a></div>
        <a href={mail}>{email}</a>
      </div>
      <div>
        <iframe title="ແຜນທີ່ TREHAB ຊຽງຮາຍ" loading="lazy" src="https://www.google.com/maps?q=%E0%B8%98%E0%B8%A3%E0%B8%B5%E0%B9%81%E0%B8%AE%E0%B8%9B%E0%B8%84%E0%B8%A5%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9A%E0%B8%B3%E0%B8%9A%E0%B8%B1%E0%B8%94%20%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%9D%E0%B8%B2%E0%B8%A2%20%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2&output=embed" />
        <p>ບ້ານຫົວຝາຍ, ຕາແສງຮອບວຽງ, ເມືອງຊຽງຮາຍ</p>
        <a href={directions}>ເບິ່ງເສັ້ນທາງໃນ Google Maps ↗</a>
      </div>
    </section>
  </main>
}
