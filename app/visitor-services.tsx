import {services} from "./clinic"
import styles from "./en/visit.module.css"

const covers = ["plantar-heel-pain-rehabilitation.jpg","return-to-sport-readiness.jpg","office-syndrome-cover.png","return-to-running.jpg","what-is-physical-therapy.png","exercise-rehabilitation.png","manual-therapy.png","mld-athlete-recovery.jpg"]
const order = [1,3,6,0,2,4,5,7]

export default function VisitorServices({items,english=false}:{items:string;english?:boolean}){
  return <div className={styles.grid}>
    {items.split("|").map((label,i)=>{
      const index = order[i]
      const slug = services[index][0]
      return <a key={slug} href={(english?"/en":"")+"/services/"+slug}>
        <div className={styles.cover}>
          <img src={"/assets/"+covers[index]} alt="" loading="lazy" width="480" height="300"/>
          <b aria-hidden="true">{String(i+1).padStart(2,"0")}</b>
        </div>
        <div className={styles.caption}>{label}<span aria-hidden="true">↗</span></div>
      </a>
    })}
  </div>
}