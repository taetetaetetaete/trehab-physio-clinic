"use client"
import {useState} from "react"
import s from "./trip.module.css"

const routes=[
  {name:"Old town after hours",stops:[
    {name:"Clock Tower",query:"Chiang Rai Clock Tower",pic:1,time:"Late afternoon",tip:"Start with a short loop around the streets near the clock tower. Stop for a cool drink before the evening market.",easy:"Take a seat at a nearby café and watch the changing light from one spot."},
    {name:"Night Bazaar",query:"Chiang Rai Night Bazaar",pic:2,time:"Dinner",tip:"Follow the food stalls near Bus Terminal 1. Share a few dishes and finish with a slow browse through the market.",easy:"Head for a food court first. Find a table and explore just the nearest stalls."}
  ]},
  {name:"White Temple to tea country",stops:[
    {name:"White Temple",query:"Wat Rong Khun",pic:0,time:"Morning",tip:"Look for the temple’s reflection from the courtyard. Break for lunch before heading out to the park.",easy:"Check step-free access before leaving and agree on a nearby pick-up point with your driver."},
    {name:"Singha Park",query:"Singha Park Chiang Rai",pic:3,time:"Afternoon",tip:"Look for the golden lion, then pick one tea viewpoint. Leave time for a drink before returning to town.",easy:"Ask the visitor centre about in-park transport and a viewpoint with seating."}
  ]},
  {name:"Blue Temple & a slower finish",stops:[
    {name:"Blue Temple",query:"Wat Rong Suea Ten",pic:5,time:"Morning",tip:"Take in the blue and gold details before a long lunch. Keep the rest of the day flexible.",easy:"Arrange a drop-off close to the entrance. Ask about access before planning the visit."},
    {name:"TREHAB Clinic",query:"ธรีแฮปคลินิกกายภาพบำบัด บ้านหัวฝาย",pic:-1,time:"Optional · by appointment",tip:"If a walk or a flight left you with questions, bring them to a confirmed appointment. Weekday visits start at 16:45.",easy:"Confirm your appointment and ask about drop-off access before travelling."}
  ]}
]
export default function Planner(){
  const [count,setCount]=useState(3)
  const [day,setDay]=useState(0)
  const [index,setIndex]=useState(0)
  const [easy,setEasy]=useState(false)
  const route=routes[day]
  const focus=[
    ["Walking endurance","At the clock tower, choose a comfortable distance to your next seat. At dinner, think back: was it walking or standing in line that made you want a break?"],
    ["Strength & balance","Notice how you manage steps and getting up from a café chair. Use your usual support. If either task feels difficult, ask a physio to look at that movement with you."],
    ["A routine to take home","Choose one activity you want to keep doing after the trip. At your appointment, ask for a practical exercise you can repeat at home. If you already manage lymphoedema, bring your care plan."]
  ][day]
  const stop=route.stops[index]
  const places=route.stops.map(x=>encodeURIComponent(x.query+", Chiang Rai, Thailand"))
  const directions="https://www.google.com/maps/dir/?api=1&origin="+places[0]+"&destination="+places[1]
  const message="Hello TREHAB, I’m planning a "+count+"-day trip to Chiang Rai. Could you confirm the fee and available appointments? My dates are: "
  function selectDay(n:number){setDay(n);setIndex(0)}
  return <section id="plan" className={s.plan}>
    <small>Self-guided itinerary</small><h2>How long are you staying?</h2><p>Choose a day, then tap a stop to see its map. Each route includes a physiotherapist’s tip for staying active as you age.</p>
    <div className={s.controls}>{[1,2,3].map(n=><button key={n} aria-pressed={n===count} onClick={()=>{setCount(n);if(day>=n)selectDay(n-1)}}>{n} {n===1?"day":"days"}</button>)}
      <label><input type="checkbox" checked={easy} onChange={e=>setEasy(e.target.checked)}/> Less walking</label>
    </div>
    <div className={s.tabs}>{routes.slice(0,count).map((r,i)=><button key={r.name} aria-pressed={day===i} onClick={()=>selectDay(i)}><small>DAY 0{i+1}</small>{r.name}</button>)}</div>
    <div className={s.board}>
      <div className={s.rail}>{route.stops.map((p,i)=><button key={p.name} onClick={()=>setIndex(i)} aria-pressed={index===i}>
        <b>{i?"B":"A"}</b><img width="70" height="60" alt="" src={p.pic<0?"/assets/manual-therapy.png":"/assets/chiangrai-city-"+p.pic+".jpg"}/><span><small>{p.time}</small>{p.name}</span>
      </button>)}
      <p aria-live="polite">{easy?stop.easy:stop.tip}</p>
      <div className={s.focus} aria-live="polite"><small>Physio focus · Day {day+1}</small><strong>{focus[0]}</strong><p>{focus[1]}</p></div>
      {stop.pic<0&&<a href="#book">Check clinic hours &amp; book ↓</a>}
      <a className={s.go} href={directions} target="_blank" rel="noreferrer">Get directions · A → B ↗</a></div>
      <div className={s.pin}>
        <div className={s.preview}><img key={stop.name} src={stop.pic<0?"/assets/manual-therapy.png":"/assets/chiangrai-city-"+stop.pic+".jpg"} alt="" loading="lazy"/><strong>{stop.name}</strong></div>
        <iframe key={stop.query} loading="lazy" title={"Map: "+stop.name} src={"https://www.google.com/maps?q="+places[index]+"&z=16&output=embed"}/>
        <a href={stop.pic<0?"https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7":"https://www.google.com/maps/search/?api=1&query="+places[index]} target="_blank" rel="noreferrer">{index?"B":"A"} · {stop.name} ↗</a>
      </div>
    </div>
    <div className={s.end}><a href={"mailto:trehab@welkub.com?subject=Chiang%20Rai%20trip&body="+encodeURIComponent(message)}>Ask about my {count}-day trip →</a>
      {day+1<count?<button onClick={()=>selectDay(day+1)}>Next day →</button>:<a href="#explore">Explore the photo guide ↓</a>}
    </div>
  </section>
}
