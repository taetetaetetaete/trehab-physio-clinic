"use client"
import {useState} from "react"
import s from "./trip.module.css"

const days=[
  ["Old town","Chiang Rai Clock Tower","Start near the golden clock tower. Take a short loop on the surrounding streets, then settle in at a café.","Choose a single street and a seated stop instead of a loop.","Leave the afternoon open. If you have a confirmed clinic visit, bring one question about walking, stairs or luggage."],
  ["Temple morning","Wat Rong Khun","Visit the White Temple in the morning. Notice the mirrored details from the courtyard before deciding how much more to explore.","Ask about step-free access before travelling. Skip the longer circuit and arrange a pick-up near the entrance.","Keep lunch unhurried. Compare today’s walking with yesterday’s and decide if you want a quieter evening."],
  ["Tea country","Singha Park Chiang Rai","Spend the morning among the tea fields. Pick one viewpoint rather than trying to cover the entire park.","Ask the visitor centre about transport inside the park and choose a stop with seating.","Before heading home, choose one habit worth keeping, like a short walk with a friend after breakfast."]
]
export default function Planner(){
  const [count,setCount]=useState(3)
  const [easy,setEasy]=useState(false)
  const message="Hello TREHAB, I’m planning a "+count+"-day trip to Chiang Rai. Could you confirm the fee and available appointments? My dates are: "
  return <section id="plan" className={s.plan}>
    <small>Your itinerary · Self-guided</small><h2>How long are you staying?</h2>
    <div className={s.controls}>{[1,2,3].map(n=><button key={n} aria-pressed={n===count} onClick={()=>setCount(n)}>{n} {n===1?"day":"days"}</button>)}
      <label><input type="checkbox" checked={easy} onChange={e=>setEasy(e.target.checked)}/> Less walking</label>
    </div>
    <div className={s.days} aria-live="polite">{days.slice(0,count).map(([title,place,walk,short,rest],i)=>
      <article key={place}><small>Day 0{i+1}　/　{title}</small><h3>{place}</h3>
      <p>{easy?short:walk}</p><strong>Slow down</strong><p>{rest}</p>
      <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place+", Chiang Rai, Thailand")}>Open in Google Maps ↗</a></article>)}</div>
    <a href={"mailto:trehab@welkub.com?subject=Chiang%20Rai%20trip&body="+encodeURIComponent(message)}>Ask about a visit during my {count}-day trip →</a>
  </section>
}
