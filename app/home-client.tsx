"use client";
import { Activity, Dumbbell, Monitor, Footprints, House, Brain, Hand, Droplets } from "lucide-react";
import "./service-menu.css";
import {therapists,services,profiles} from "./clinic";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const serviceMenu = [
  [Activity,"ช็อคเวฟบำบัด","Shockwave Therapy"],
  [Dumbbell,"กายภาพบำบัดนักกีฬา","Sports Rehabilitation"],
  [Monitor,"ออฟฟิศซินโดรม","Office Syndrome"],
  [Footprints,"กายภาพบำบัดนักวิ่ง","Running Rehabilitation"],
  [House,"กายภาพบำบัดที่บ้าน","Home Physiotherapy"],
  [Brain,"ฟื้นฟูโรคหลอดเลือดสมองและ IMC","Stroke & Intermediate Care"],
  [Hand,"หัตถบำบัด","Manual Therapy"],
  [Droplets,"นวดระบายน้ำเหลือง","Lymphatic Drainage"],
] as const;

const strengths = ["Manual Therapy", "Therapeutic Exercise", "Sports Rehabilitation", "Shockwave Therapy", "กายภาพบำบัดที่บ้าน", "เครื่องมือกายภาพบำบัดมาตรฐาน"];
const techniques = ["Joint Mobilization", "Soft Tissue Technique", "Myofascial Release", "Trigger Point Technique", "Stretching", "Movement Correction"];
const carePoints = ["ดูแลแบบ 1 ต่อ 1", "ประเมินก่อนการรักษาทุกครั้ง", "วางแผนตามอาการเฉพาะบุคคล", "ติดตามผลการรักษาอย่างต่อเนื่อง"];
const exercisePrograms = [
  { title:"กายภาพบำบัดอาการบาดเจ็บจากกีฬา", subtitle:"Sports Injury & Sports Rehabilitation", description:"เล่าให้เราฟังว่าเจ็บตอนทำท่าไหน เราจะตรวจจุดที่เจ็บและดูว่าขยับได้แค่ไหน" },
  { title:"กายภาพบำบัดหลังผ่าตัด", subtitle:"Post-operative Rehabilitation", description:"ค่อย ๆ ฝึกขยับข้อและเพิ่มกำลังกล้ามเนื้อตามระยะพักฟื้นและข้อแนะนำของแพทย์" },
  { title:"กายภาพบำบัดอาการปวดคอ บ่า ไหล่ และหลัง", subtitle:"Neck, Shoulder & Back Pain", description:"ดูว่าท่านั่ง งานที่ทำ หรือการยกของมีผลกับอาการปวดอย่างไร แล้วเลือกท่าฝึกที่ทำได้จริง" },
  { title:"ฝึกการทรงตัวและเสริมความแข็งแรง", subtitle:"Balance & Strength Training", description:"ฝึกลุกจากเก้าอี้ เดิน และขึ้นลงบันไดตามกำลังของคุณ" },
  { title:"กายภาพบำบัดสำหรับนักวิ่ง", subtitle:"Running Rehabilitation", description:"ดูตารางซ้อมและท่าวิ่ง หาจุดที่เจ็บ แล้ววางแผนกลับไปวิ่งทีละช่วง" },
  { title:"ฟื้นฟูเพื่อกลับไปเล่นกีฬา", subtitle:"Return to Sport", description:"ลองวิ่ง หยุด หรือเปลี่ยนทิศทางในท่าที่ใช้จริงก่อนกลับไปซ้อมเต็มรูปแบบ" },
  { title:"ประเมินและป้องกันการบาดเจ็บจากกีฬา", subtitle:"Sports Injury Prevention", description:"ตรวจการทรงตัวและการลงน้ำหนัก เพื่อดูว่าควรฝึกส่วนไหนเพิ่มก่อนลงสนาม" },
  { title:"เตรียมความพร้อมร่างกายสำหรับ Running & HYROX", subtitle:"Running & HYROX Performance", description:"ฝึกความอึดและกำลังกล้ามเนื้อให้เข้ากับระยะวิ่งและแต่ละสถานีของ HYROX" },
  { title:"กายภาพบำบัดผู้ป่วยโรคหลอดเลือดสมอง", subtitle:"Stroke Rehabilitation", description:"ฝึกนั่ง ยืน เดิน และใช้แขนทำกิจวัตรที่บ้านร่วมกับผู้ดูแล" },
  { title:"ฟื้นฟูผู้ป่วยระยะกลาง (IMC)", subtitle:"Intermediate Care", description:"หลังออกจากโรงพยาบาล เราช่วยฝึกกิจวัตรที่ยังต้องมีคนช่วย เช่น ลุกจากเตียงหรือย้ายไปนั่งเก้าอี้" },
];
const trainingTypes = ["Balance Training", "Strength Training", "Mobility", "Functional Movement"];
const fourT = [
  { letter:"T1", name:"Test", thai:"ทดสอบและประเมิน", items:["ซักประวัติ", "ประเมิน Pain Scale", "ตรวจการเคลื่อนไหว", "วิเคราะห์ท่าทางและชีวกลศาสตร์", "Movement Screening"] },
  { letter:"T2", name:"Treat", thai:"รักษา", items:["Manual Therapy", "Soft Tissue Technique", "Joint Mobilization", "เครื่องมือกายภาพบำบัดตามข้อบ่งชี้"] },
  { letter:"T3", name:"Train", thai:"ฝึกฟื้นฟู", items:["Therapeutic Exercise", "Strength Training", "Mobility Training", "Core Stability", "Functional Rehabilitation"] },
  { letter:"T4", name:"Talent", thai:"พัฒนาศักยภาพ", items:["Return to Work", "Return to Running", "Return to Sport", "เพิ่มสมรรถภาพทางกาย", "ยกระดับคุณภาพชีวิต"] },
];
const aboutHighlights = ["ดูแลโดยผู้ประกอบวิชาชีพกายภาพบำบัด", "ตรวจประเมินก่อนวางแผนการรักษา", "ให้บริการแบบรายบุคคล", "ผสานหัตถบำบัดกับการออกกำลังกาย", "มีระบบติดตามผลการรักษา", "ให้บริการทั้งที่คลินิกและที่บ้าน"];
const googleReviews = [
  { initials:"NS", name:"Nattarika Suphakul", rating:5, date:"2 เดือนที่แล้ว", text:"คลินิกดีมาก สะอาด คุณหมอให้คำแนะนำดี บอกรายละเอียดครบถ้วน สามารถกลับไปทำเองที่บ้านได้ ราคาเป็นกันเอง" },
  { initials:"N0", name:"Night 0002", rating:5, date:"ปีที่แล้ว", text:"ดีมาก ราคากันเอง คุณหมอพูดคุยง่าย สบาย ๆ อธิบายได้เข้าใจหมดเลยครับ" },
  { initials:"KT", name:"Kee Thana", rating:5, date:"ปีที่แล้ว", text:"บริการดีครับ ใส่ใจรายละเอียดของคนไข้ครับ" },
];
const googleReviewsUrl = "https://maps.app.goo.gl/GCwkegB9NXeTwe667";
const conditionGroups = [
  {id:"neck-shoulder", title:"คอ บ่า ไหล่", items:[
    {"name":"ปวดคอ บ่า หรือสะบักจากการทำงาน (ออฟฟิศซินโดรม)","path":"/services/office-syndrome"},
    {"name":"ปวดคอร้าวลงแขน","path":"/articles/neck-pain-radiating-arm-vs-office-syndrome"},
    {"name":"ข้อไหล่ติด (Frozen Shoulder)","path":"/articles/frozen-shoulder-vs-shoulder-pain"},
    {"name":"เอ็นไหล่อักเสบ","path":"/services/manual-therapy"}
  ]},
  {id:"arm-hand", title:"ข้อศอก ข้อมือ และมือ", items:[
    {"name":"ปวดข้อศอกด้านนอกหรือด้านใน (Tennis / Golfer’s Elbow)","path":"/articles/tennis-elbow-vs-golfers-elbow"},
    {"name":"พังผืดกดทับเส้นประสาทข้อมือ","path":"/services/office-syndrome"},
    {"name":"เอ็นข้อมืออักเสบด้านนิ้วโป้ง","path":"/services/manual-therapy"},
    {"name":"นิ้วล็อก","path":"/services/manual-therapy"}
  ]},
  {id:"back-hip", title:"หลังและสะโพก", items:[
    {"name":"ปวดหลังส่วนล่าง","path":"/articles/low-back-pain-physiotherapy"},
    {"name":"ปวดหลังร้าวลงขา เกี่ยวกับหมอนรองกระดูกทับเส้นประสาทไหม?","path":"/articles/back-pain-radiating-leg-not-always-disc-herniation"},
    {"name":"ปวดสะโพกด้านข้างเมื่อนอนตะแคง","path":"/articles/lateral-hip-pain-when-side-lying"}
  ]},
  {id:"thigh-knee", title:"ต้นขาและเข่า", items:[
    {"name":"กล้ามเนื้อต้นขาด้านหลังบาดเจ็บ","path":"/services/sports-rehabilitation"},
    {"name":"ข้อเข่าเสื่อม","path":"/articles/knee-pain-walking-running-stairs"},
    {"name":"ปวดหน้าเข่าเวลาขึ้นบันได","path":"/articles/knee-pain-walking-running-stairs"},
    {"name":"ปวดเข่าด้านนอก (IT Band Syndrome)","path":"/articles/it-band-running"},
    {"name":"เอ็นไขว้หน้าเข่าฉีก (ACL)","path":"/services/sports-rehabilitation"},
    {"name":"หมอนรองเข่าฉีก","path":"/services/sports-rehabilitation"}
  ]},
  {id:"ankle-foot", title:"ข้อเท้าและเท้า", items:[
    {"name":"ข้อเท้าแพลง","path":"/articles/acute-injury-rice-police-peace-love"},
    {"name":"เอ็นร้อยหวายอักเสบ","path":"/articles/achilles-after-running"},
    {"name":"ปวดส้นเท้าก้าวแรกตอนเช้า (รองช้ำ)","path":"/articles/plantar-heel-pain-return-to-walking-running"}
  ]},
  {id:"sport", title:"การบาดเจ็บและกลับไปเล่นกีฬา", items:[
    {"name":"เพิ่งบาดเจ็บจากกีฬา ควรเริ่มดูแลอย่างไร?","path":"/articles/acute-injury-rice-police-peace-love"},
    {"name":"กลับไปวิ่งหลังบาดเจ็บ (Return to Running)","path":"/articles/return-to-running-after-injury"},
    {"name":"ประเมินความพร้อมก่อนกลับไปเล่นกีฬา (Return to Sport)","path":"/articles/return-to-sport-readiness"}
  ]},
  {id:"recovery", title:"ฟื้นฟูหลังผ่าตัดและโรคหลอดเลือดสมอง", items:[
    {"name":"กายภาพบำบัดหลังผ่าตัด","path":"/articles/what-is-physical-therapy"},
    {"name":"ฟื้นฟูหลังโรคหลอดเลือดสมอง (Stroke)","path":"/services/stroke-rehabilitation"}
  ]},
  {id:"postpartum", title:"คุณแม่หลังคลอด", items:[
    {"name":"ฟื้นฟูร่างกายหลังคลอด","path":"/#contact"},
    {"name":"ปรึกษาเรื่องการกระตุ้นน้ำนม","path":"/#contact"}
  ]}
]
const trehabConditions = conditionGroups.flatMap(group=>group.items)
const trehabSportFlow = ["Assessment", "Pain Management", "Strength & Mobility", "Movement Training", "Sport-specific Training", "Return to Sport"];
const trehabCareSteps = ["ประเมินอาการและการเคลื่อนไหว", "วางแผนการรักษาเฉพาะบุคคล", "รักษาและฟื้นฟูสมรรถภาพ", "ประเมินผลและติดตามความก้าวหน้า"];
const trehabFaqs = [
  {q:"ต้องจองคิวก่อนไหม?",a:"แนะนำให้จองก่อนผ่าน LINE @trehab หรือโทร 092-939-0919 บอกวันที่และเวลาที่สะดวก แล้วรอคลินิกยืนยันคิว"},
  {q:"ต้องพบแพทย์ก่อนทำกายภาพบำบัดไหม?",a:"ถ้าไม่แน่ใจ โทรมาถามก่อนได้ นักกายภาพบำบัดจะซักประวัติและตรวจอาการ หากต้องตรวจเพิ่มเติม เราจะแนะนำให้พบแพทย์"},
  {q:"ครั้งแรกต้องเผื่อเวลาเท่าไหร่?",a:"ขึ้นอยู่กับอาการและวิธีรักษา ตอนจองบอกเราได้เลยว่ามีเวลาถึงกี่โมง จะได้ช่วยดูคิวให้"},
  {q:"มาครั้งแรกต้องเตรียมอะไรบ้าง?",a:"ใส่เสื้อผ้าที่ขยับสะดวก ถ้ามีผลตรวจหรือคำแนะนำจากแพทย์ นำมาด้วยได้เลย"},
  {q:"บาดเจ็บจากกีฬา มาประเมินได้ไหม?",a:"ได้ เราดูแลทั้งนักวิ่งและคนเล่นกีฬา ตั้งแต่ตรวจอาการบาดเจ็บไปจนถึงวางแผนกลับไปซ้อม"},
  {q:"มีกายภาพบำบัดที่บ้านในเชียงรายไหม?",a:"มี แจ้งตำบลและจุดสังเกตใกล้บ้านผ่าน LINE เราจะเช็กพื้นที่ให้บริการ ค่าเดินทาง และคิวที่ว่างให้"},
  {q:"ขอใบเสร็จหรือเอกสารเบิกได้ไหม?",a:"ส่งรายการเอกสารที่หน่วยงานของคุณต้องการมาให้เราตรวจสอบก่อนจองได้เลย"},
  {q:"จอดรถที่ไหนได้บ้าง?",a:"โทร 092-939-0919 ก่อนเดินทาง เราจะช่วยเช็กที่จอดรถในวันนัดให้"},
];

function ChiangRaiLines() {
  return <svg className="chiangrai-lines" viewBox="0 0 1440 780" aria-hidden="true">
    <g className="line-back"><path d="M-30 480 130 345 242 425 365 292 514 430 668 280 815 422 970 306 1115 410 1284 266 1480 430"/><path d="M-20 556c160-55 265-38 377 4 121 45 218 58 345 0 147-68 253-59 398 1 116 47 228 43 378-14"/></g>
    <g className="landmark"><path d="M110 603h250M162 603v-120h146v120M187 483l48-75 48 75M205 459h60M221 430h28M235 408v-30M210 527h50M187 566h96"/><path d="M1068 611h264M1111 611v-203h176v203M1085 408h228M1137 408l62-83 62 83M1165 352h68M1198 325v-50M1143 463h112M1143 520h112M1143 577h112"/></g>
    <g className="motion"><path d="M30 675c230-88 382 40 570-24s337-48 481 3 258 26 391-21"/><path d="M-16 718c257-75 388 58 593-5s345-35 487 13 261 18 415-31"/></g>
    <circle className="pulse-dot dot-one" cx="420" cy="655" r="7"/><circle className="pulse-dot dot-two" cx="992" cy="675" r="7"/>
  </svg>;
}

function FooterVisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const loadCount = async () => {
      try {
        const hasCounted = sessionStorage.getItem("trehab-visitor-counted") === "1";
        const response = await fetch("/api/visitor-count", {
          method: hasCounted ? "GET" : "POST",
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as { count?: number };
        if (typeof data.count === "number") {
          setCount(data.count);
          if (!hasCounted) sessionStorage.setItem("trehab-visitor-counted", "1");
        }
      } catch {
        // Keep the footer usable when the counter service is unavailable.
      }
    };

    void loadCount();
  }, []);

  return (
    <p className="trehab-visitor-count" aria-live="polite">
      <span aria-hidden="true">◉</span>
      จำนวนผู้เข้าชมเว็บไซต์
      <strong>{count === null ? "—" : count.toLocaleString("th-TH")}</strong>
      <small>ครั้ง</small>
    </p>
  );
}

export default function Home() {

  const athleteRef = useRef<HTMLDivElement>(null);

  const moveAthletes = (event: PointerEvent<HTMLElement>) => {
    if (!athleteRef.current || !window.matchMedia("(min-width: 1001px) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    athleteRef.current.style.setProperty("--trehab-athlete-x", `${x * 18}px`);
    athleteRef.current.style.setProperty("--trehab-athlete-y", `${y * 12}px`);
    athleteRef.current.style.setProperty("--trehab-athlete-rotate", `${x * 0.7}deg`);
  };

  const resetAthletes = () => {
    athleteRef.current?.style.removeProperty("--trehab-athlete-x");
    athleteRef.current?.style.removeProperty("--trehab-athlete-y");
    athleteRef.current?.style.removeProperty("--trehab-athlete-rotate");
  };

  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:trehabFaqs.map(({q,a})=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))})}}/>
    <section className="hero" onPointerMove={moveAthletes} onPointerLeave={resetAthletes}>
      <header className="site-header">
        <nav className="nav shell" aria-label="เมนูหลัก">
          <a className="brand" href="#top" aria-label="ธรีแฮปคลินิกกายภาพบำบัด หน้าแรก"><Image src="/assets/trehab-logo-current.svg" width={220} height={83} alt="โลโก้ธรีแฮปคลินิกกายภาพบำบัด" priority/></a>
          <div className="nav-links"><a href="#manual-therapy">การรักษา</a><a href="#exercise-rehabilitation">การฟื้นฟู</a><a href="#trehab-4t">TREHAB 4T</a><a href="#physiotherapists">ทีมของเรา</a><Link href="/articles">บทความ</Link><a href="#contact">ติดต่อ</a></div>
          <div className="nav-actions"><span className="location"><i/> Chiang Rai</span><a className="nav-line" href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">LINE @trehab</a></div>
        </nav>
      </header>
      <div className="hero-background" aria-hidden="true"/><div className="hero-glow"/><ChiangRaiLines/>
      <div className="hero-copy shell" id="top">
        <p className="eyebrow">TREHAB PHYSIOTHERAPY CLINIC</p>
        <h1>บาดเจ็บจากการเล่นกีฬา<br/><span>ปรึกษานักกายภาพบำบัด</span></h1>
        <p className="hero-note">เจ็บตอนไหน อยากกลับไปเล่นกีฬาอะไร เล่าให้เราฟังได้เลย</p>
        <a className="line-button" href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer"><span className="line-mark">LINE</span>ปรึกษาผ่าน LINE<span aria-hidden="true">↗</span></a>
      </div>
      <div ref={athleteRef} className="hero-athletes trehab-athlete-parallax" aria-label="นักวิ่งและนักแบดมินตันกลับไปเล่นกีฬาอย่างมั่นใจ"><Image src="/assets/hero-return-to-sport-v2.png" fill sizes="(max-width: 900px) 92vw, 48vw" alt="นักวิ่งชายและนักแบดมินตันหญิง เห็นใบหน้าชัดเจนและกำลังกลับไปเล่นกีฬาอย่างมั่นใจ" priority unoptimized/></div>
    </section>
    <section className="strength-bar" aria-label="จุดเด่นของคลินิก"><div className="strength-track">{[...strengths,...strengths].map((item,index)=><span key={`${item}-${index}`}><b>{String(index%6+1).padStart(2,"0")}</b>{item}</span>)}</div></section>
    <section className="trehab-menu" id="services" aria-labelledby="trehab-menu-title">
      <div className="shell">
        <div className="trehab-menu-intro">
          <div><p lang="en">TREHAB · CHIANG RAI</p>
          <h2 id="trehab-menu-title">คลินิกกายภาพบำบัด <span>เชียงราย</span></h2></div>
          <p>ธรีแฮปอยู่ที่บ้านหัวฝาย ต.รอบเวียง อ.เมืองเชียงราย นักกายภาพบำบัดของเราดูแลคุณทั้งที่คลินิกและที่บ้าน</p>
        </div>
        <div className="trehab-menu-grid">
          {services.map(([slug,name],i)=>{
            const [Icon,thai,english]=serviceMenu[i];
            return <a key={slug} href={"/services/"+slug} title={name}>
              <Icon size={32} strokeWidth={1.7} aria-hidden="true"/>
              <svg className="trehab-ripple" aria-hidden="true" viewBox="0 0 150 94" fill="none">
                {Array.from({length:10},(_,j)=><path key={j} d={`M 0 ${12+j*6} C 72 ${-30+j*7} 66 ${116-j*6} 160 ${40-j*6}`}/>)}
              </svg>
              <div><h3>{thai}</h3><span lang="en">{english}</span></div>
            </a>
          })}
        </div>
      </div>
    </section>
    <section className="manual shell" id="manual-therapy">
      <div className="manual-visual"><div className="photo-frame"><Image src="/assets/manual-therapy.png" fill sizes="(max-width: 900px) 100vw, 48vw" alt="นักกายภาพบำบัดกำลังตรวจและรักษาผู้รับบริการด้วยเทคนิค Manual Therapy"/></div><div className="visual-label"><b>01</b><span>ASSESS<br/>TREAT<br/>MOVE</span></div></div>
      <div className="manual-content"><p className="section-kicker">MANUAL THERAPY</p><h2>หัตถบำบัด<br/><span>ตรวจและรักษาด้วยมือ</span></h2><p className="description">ถ้าเอื้อมหยิบของแล้วเจ็บไหล่ เราจะดูว่าคุณยกแขนได้แค่ไหน ตรวจกล้ามเนื้อและข้อต่อ แล้วเลือกวิธีรักษาด้วยมือ (Manual Therapy) และท่าฝึกที่เหมาะกับคุณ</p><div className="tags" aria-label="เทคนิคหัตถบำบัด">{techniques.map(item=><span key={item}>{item}</span>)}</div><div className="care-grid">{carePoints.map((item,index)=><article key={item}><span>{String(index+1).padStart(2,"0")}</span><p>{item}</p></article>)}</div></div>
    </section>
    <section id="conditions" className="trehab-conditions" aria-labelledby="trehab-conditions-title"><div className="shell"><div className="trehab-enhance-heading"><div><p className="section-kicker">CONDITIONS WE CARE FOR</p><h2 id="trehab-conditions-title">อาการที่เราดูแล</h2></div><p>เจ็บตรงไหน หรืออยากกลับไปทำอะไร? เลือกหัวข้อเพื่ออ่านวิธีดูแลตัวเองและดูบริการกายภาพบำบัดที่ TREHAB เชียงราย</p></div>
    <nav className="trehab-condition-tabs" aria-label="ไปยังกลุ่มอาการ">
      {conditionGroups.map(({id,title})=><a key={id} href={"#conditions-"+id}>{title}</a>)}
    </nav>
    {conditionGroups.map(({id,title,items})=><section key={id} className="trehab-condition-group" id={"conditions-"+id} aria-labelledby={"title-"+id}>
      <h3 id={"title-"+id}>{title}</h3>
      <div className="trehab-condition-grid">{items.map(item=><article key={item.name}>
        <span>{String(trehabConditions.indexOf(item)+1).padStart(2,"0")}</span>
        <h4><a href={item.path}>{item.name}</a></h4>
      </article>)}</div>
    </section>)}
    <aside className="trehab-assessment" aria-labelledby="trehab-assessment-title">
      <div><h3 id="trehab-assessment-title">ไม่พบอาการของคุณในรายการ?</h3>
      <p>จองคิวเข้ามาได้เลย นักกายภาพบำบัดจะประเมินอาการนอกเหนือจากรายการนี้ให้โดยไม่คิดค่าใช้จ่าย</p></div>
      <a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">จองคิวประเมินฟรีผ่าน LINE <span aria-hidden="true">↗</span></a>
    </aside>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ItemList",name:"อาการที่เราดูแล",numberOfItems:trehabConditions.length,itemListElement:trehabConditions.map(({name,path},i)=>({"@type":"ListItem",position:i+1,name,url:"https://www.trehabphysio.com"+path}))})}}/></div></section>
    <section className="exercise" id="exercise-rehabilitation">
      <div className="exercise-head shell trehab-service-heading">
        <div><p className="section-kicker light">EXERCISE REHABILITATION</p><h2>โปรแกรมกายภาพบำบัด<br/><span>และฟื้นฟูสมรรถภาพ</span></h2></div>
        <p><strong>เราดูแลอาการปวดและบาดเจ็บจากกีฬา ฟื้นฟูหลังผ่าตัด หลังโรคหลอดเลือดสมอง และดูแลผู้ป่วยระยะกลาง (IMC)</strong> ท่าฝึกจะแตกต่างกันตามสิ่งที่คุณอยากกลับไปทำ ตั้งแต่เดินในบ้านจนถึงลงแข่ง</p>
      </div>
      <div className="exercise-media shell">
        <div className="exercise-photo"><Image src="/assets/exercise-rehabilitation.png" fill sizes="(max-width: 900px) 100vw, 60vw" alt="นักกายภาพบำบัดแนะนำการฝึก Exercise Rehabilitation"/><div className="training-strip">{trainingTypes.map((item,index)=><span key={item}><b>0{index+1}</b>{item}</span>)}</div></div>
        <div className="program-grid trehab-service-grid">{exercisePrograms.map((item,index)=><article className="trehab-service-card" key={item.title}><span>{String(index+1).padStart(2,"0")}</span><h3><a style={{color:"inherit",textDecoration:"none"}} href={index===1||index===3?"#contact":"/services/"+services[[1,6,2,5,3,1,1,3,5,5][index]][0]}>{item.title}</a></h3><small className="trehab-service-subtitle">{item.subtitle}</small><p className="trehab-service-description">{item.description}</p><i aria-hidden="true">↗</i></article>)}</div>
      </div>
      <div className="exercise-action shell"><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">ประเมินก่อนเริ่มโปรแกรม <span aria-hidden="true">→</span></a></div>
    </section>
    <section className="trehab-sports-rehab" aria-labelledby="trehab-sports-title"><div className="shell"><div className="trehab-enhance-heading trehab-enhance-heading-light"><div><p className="section-kicker light">SPORTS REHABILITATION</p><h2 id="trehab-sports-title">From Injury to <span>Return to Sport</span></h2></div><p>ก่อนกลับลงสนาม เราจะดูทั้งกำลังกล้ามเนื้อ การทรงตัว และท่าที่ต้องใช้ในกีฬาของคุณ</p></div><div className="trehab-sport-flow">{trehabSportFlow.map((step,index)=><article key={step}><span>{String(index+1).padStart(2,"0")}</span><h3>{step}</h3>{index<trehabSportFlow.length-1&&<i aria-hidden="true">→</i>}</article>)}</div><a className="trehab-consistent-cta" href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">ปรึกษานักกายภาพบำบัด <span aria-hidden="true">→</span></a></div></section>
    <section className="trehab-process" id="trehab-4t">
      <div className="process-heading shell"><p className="section-kicker">TREHAB METHOD</p><h2>กระบวนการดูแลแบบ <span>TREHAB 4T</span></h2><p>ตรวจอาการ รักษา ฝึก แล้วค่อยเพิ่มความยากตามกำลังของคุณ</p></div>
      <div className="t-cards shell">{fourT.map((step,index)=><article key={step.name} className={`t-card t-${index+1}`}><div className="t-card-top"><span>{step.letter}</span><b>0{index+1}</b></div><h3>{step.name}</h3><h4>{step.thai}</h4><ul>{step.items.map(item=><li key={item}>{item}</li>)}</ul>{index<3&&<i className="card-arrow" aria-hidden="true">→</i>}</article>)}</div>
      <div className="flow shell" aria-label="ขั้นตอน Test ไปสู่ผลลัพธ์ที่ยั่งยืน">{["Test","Treat","Train","Talent","ผลลัพธ์ที่ยั่งยืน"].map((item,index)=><div key={item} className={index===4?"flow-result":""}><span>{index<4?`0${index+1}`:"✓"}</span><b>{item}</b>{index<4&&<i aria-hidden="true">→</i>}</div>)}</div>
    </section>
    <section className="trehab-care-path" aria-labelledby="trehab-care-title"><div className="shell"><div className="trehab-enhance-heading"><div><p className="section-kicker">YOUR CARE JOURNEY</p><h2 id="trehab-care-title">ขั้นตอนการดูแลที่ TREHAB</h2></div><p>มาครั้งแรกเราจะตรวจอะไรบ้าง แล้วรู้ได้อย่างไรว่าดีขึ้น?</p></div><div className="trehab-care-grid">{trehabCareSteps.map((step,index)=><article key={step}><b>{String(index+1).padStart(2,"0")}</b><span aria-hidden="true">{index===0?"◎":index===1?"◇":index===2?"＋":"✓"}</span><h3>{step}</h3></article>)}</div></div></section>
    <section className="about shell" id="about-trehab">
      <div className="about-photo"><Image src="/assets/trehab-clinic-atmosphere.png" fill sizes="(max-width: 900px) 100vw, 50vw" alt="บรรยากาศภายในธรีแฮปคลินิกกายภาพบำบัด"/><div className="about-stamp"><b>TREHAB</b><span>PHYSIOTHERAPY<br/>CHIANG RAI</span></div></div>
      <div className="about-content"><p className="section-kicker">ABOUT TREHAB</p><h2>ที่ TREHAB<br/><span>เราดูแลมากกว่าอาการปวด</span></h2><p className="about-description">คนสองคนอาจปวดเข่าเหมือนกัน แต่คนหนึ่งอยากขึ้นบันไดที่บ้าน อีกคนอยากกลับไปวิ่ง เราจึงเริ่มด้วยคำถามว่า “ตอนนี้อยากกลับไปทำอะไรที่สุด?” แล้วค่อยวางแผนฝึกด้วยกัน</p><div className="about-list">{aboutHighlights.map((item,index)=><div key={item}><span>{String(index+1).padStart(2,"0")}</span><p>{item}</p></div>)}</div></div>
    </section>
    <section className="team" id="physiotherapists">
      <div className="team-heading shell"><div><p className="section-kicker light">OUR PHYSIOTHERAPISTS</p><h2>ทีมนักกายภาพบำบัด</h2></div><p>ดูประวัติและเวลานัดของนักกายภาพบำบัดแต่ละคน</p></div>
      <div className="team-grid shell">{therapists.map((therapist,index)=><article className="therapist-card trehab-therapist-card" key={therapist.name}><div className="therapist-photo"><Image src={therapist.image} fill sizes="(max-width: 700px) 100vw, 50vw" alt={therapist.alt}/><span>PT 0{index+1}</span></div><div className="therapist-info"><div className="therapist-title"><div><p>PHYSIOTHERAPIST</p><h3><a style={{color:"inherit"}} href={"/team/"+profiles[index]}>{therapist.name}</a></h3></div><span>{therapist.license}</span></div><div className="trehab-therapist-education"><b>EDUCATION & CERTIFICATION</b><ul>{therapist.education.map(item=><li key={item}>{item}</li>)}</ul></div><div className="schedule"><div><b>จันทร์–ศุกร์</b><span>16:45–21:00 น.</span></div><div><b>เสาร์–อาทิตย์และวันหยุด</b><span>07:00–21:00 น.</span></div></div></div></article>)}</div>
    </section>
    <section className="reviews" id="reviews">
      <div className="reviews-heading shell"><div><p className="section-kicker">CLIENT EXPERIENCE</p><h2>รีวิวผู้รับบริการ</h2></div><div className="trehab-google-reviews"><span className="trehab-google-review-mark" aria-hidden="true">G</span><div><p className="trehab-google-label">GOOGLE REVIEWS</p><div className="trehab-google-stars" aria-label="คะแนน 5 ดาว">★★★★★</div><h3>5.0 จาก 15 รีวิว ณ 3 พ.ย. 2569</h3><p>ดูรีวิวและคะแนนล่าสุดบน Google Maps</p></div><a href={googleReviewsUrl} target="_blank" rel="noreferrer">ดูรีวิวทั้งหมด <span aria-hidden="true">→</span></a></div></div>
      <div className="review-grid shell">{googleReviews.map((review)=><article className="review-card trehab-google-review-card" key={review.name}><div className="review-state">รีวิวจาก GOOGLE</div><div className="review-top"><span className="review-avatar" aria-hidden="true">{review.initials}</span><div><b>{review.name}</b><span className="review-card-stars" aria-label={`คะแนน ${review.rating} ดาว`}>{"★".repeat(review.rating)}</span></div></div><blockquote>“{review.text}”</blockquote><div className="review-date"><span>เผยแพร่บน Google</span><b>{review.date}</b></div><a className="review-source-link" href={googleReviewsUrl} target="_blank" rel="noreferrer" aria-label={`ดูรีวิวของ ${review.name} บน Google Maps`}>Google Maps <span aria-hidden="true">↗</span></a></article>)}</div>
    </section>
    <section className="trehab-faq" aria-labelledby="trehab-faq-title"><div className="shell"><div className="trehab-enhance-heading"><div><p className="section-kicker">FREQUENTLY ASKED QUESTIONS</p><h2 id="trehab-faq-title">คำถามที่พบบ่อย</h2></div><p>เรื่องคิว เวลา และสิ่งที่ควรเตรียมก่อนมา</p></div><div className="trehab-faq-list">{trehabFaqs.map((item,index)=><details key={item.q}><summary><span>{String(index+1).padStart(2,"0")}</span>{item.q}<i aria-hidden="true">＋</i></summary><p>{item.a}</p></details>)}</div></div></section>
    <section className="contact" id="contact">
      <div className="contact-map"><iframe title="แผนที่ธรีแฮปคลินิกกายภาพบำบัด" src="https://www.google.com/maps?q=%E0%B8%98%E0%B8%A3%E0%B8%B5%E0%B9%81%E0%B8%AE%E0%B8%9B%E0%B8%84%E0%B8%A5%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%9A%E0%B8%B3%E0%B8%9A%E0%B8%B1%E0%B8%94%20%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%9D%E0%B8%B2%E0%B8%A2%20%E0%B9%80%E0%B8%8A%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%A3%E0%B8%B2%E0%B8%A2&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
      <div className="contact-panel"><p className="section-kicker light">VISIT TREHAB</p><h2>แผนที่และ<br/>ข้อมูลติดต่อ</h2><p className="place-name">ธรีแฮปคลินิกกายภาพบำบัด บ้านหัวฝาย อำเภอเมือง จังหวัดเชียงราย <span>ใกล้น้ำเงี้ยวป้าลี</span></p><dl><div><dt>ที่อยู่</dt><dd>บ้านหัวฝาย อำเภอเมือง จังหวัดเชียงราย</dd></div><div><dt>เวลาทำการ</dt><dd>จันทร์–ศุกร์ 16:45–21:00 น.<br/>เสาร์–อาทิตย์และวันหยุด 07:00–21:00 น.</dd></div><div><dt>โทรศัพท์</dt><dd><a href="tel:0929390919">092-939-0919</a></dd></div><div><dt>อีเมล</dt><dd><a href="mailto:trehab@welkub.com">trehab@welkub.com</a></dd></div><div><dt>LINE Official Account</dt><dd><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">@trehab</a></dd></div></dl><div className="contact-actions"><a href="https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7" target="_blank" rel="noreferrer">เปิดใน Google Maps</a><a href="tel:0929390919">โทรเลย</a><a className="action-line" href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">แชตผ่าน LINE</a></div></div>
    </section>
    <section className="final-cta"><div className="shell"><p className="section-kicker light">START YOUR RECOVERY</p><h2>ไม่แน่ใจว่าจะเริ่มยังไง?<br/><span>คุยกับนักกายภาพบำบัดได้เลย</span></h2><p>บอกวันที่สะดวก เราจะช่วยเช็กคิวและค่าใช้จ่ายก่อนนัด</p><div className="cta-buttons"><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">จองคิวผ่าน LINE</a><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">ปรึกษาผ่าน LINE</a><a href="tel:0929390919">โทร 092-939-0919</a></div></div></section>
    <footer className="footer"><div className="footer-grid shell"><div className="footer-brand"><a href="#top"><Image src="/assets/trehab-logo-current.svg" width={165} height={62} alt="โลโก้ TREHAB"/></a><p>ธรีแฮป คลินิกกายภาพบำบัดเชียงราย บ้านหัวฝาย ต.รอบเวียง ให้บริการที่คลินิกและที่บ้าน</p><a lang="en" href="/en/tourists">Visiting Chiang Rai? Plan your appointment →</a><FooterVisitorCount/></div><div><h3>เมนูเว็บไซต์</h3><a href="#manual-therapy">Manual Therapy</a><a href="#exercise-rehabilitation">Exercise Rehabilitation</a><a href="#trehab-4t">TREHAB 4T</a><a href="#about-trehab">เกี่ยวกับ TREHAB</a><a href="#physiotherapists">ทีมกายภาพบำบัด</a><Link href="/articles">บทความ</Link></div><div><h3>บริการ</h3>{services.map(([slug,name])=><a key={slug} href={"/services/"+slug}>{name}</a>)}</div><div><h3>ข้อมูลติดต่อ</h3><a href="tel:0929390919">092-939-0919</a><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer">LINE @trehab</a><a href="https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7" target="_blank" rel="noreferrer">Google Maps</a><a href="#contact">ติดต่อคลินิก</a><a href="mailto:trehab@welkub.com">trehab@welkub.com</a></div></div><div className="footer-bottom shell"><p>© {new Date().getFullYear()} TREHAB Physiotherapy Clinic. All rights reserved.</p><div><a href="/privacy-policy">นโยบายความเป็นส่วนตัว</a><a href="/cookie-policy">นโยบาย Cookies</a><a href="/terms">ข้อกำหนดการใช้บริการ</a></div></div></footer>
    <div className="floating-actions" aria-label="ทางลัดติดต่อ"><a className="float-line" href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer" aria-label="แชตผ่าน LINE"><span>LINE</span><b>แชต</b></a><a href="tel:0929390919" aria-label="โทรศัพท์"><span>☎</span><b>โทร</b></a><a href="https://line.me/R/ti/p/@trehab" target="_blank" rel="noreferrer" aria-label="จองคิว"><span>＋</span><b>จองคิว</b></a><a href="#top" aria-label="กลับขึ้นด้านบน"><span>↑</span><b>ด้านบน</b></a></div>
  </main>;
}
