"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
type SiteLanguage = "th" | "en" | "lo" | "zh-CN" | "ja";

const ORIGINAL_ORIGIN = "https://www.trehabphysio.com";
const TRANSLATED_ORIGIN = "https://www-trehabphysio-com.translate.goog";

const languages: { value: SiteLanguage; label: string; htmlLang: string }[] = [
  { value: "th", label: "ไทย", htmlLang: "th" },
  { value: "en", label: "English", htmlLang: "en" },
  { value: "lo", label: "ລາວ", htmlLang: "lo" },
  { value: "zh-CN", label: "中文", htmlLang: "zh-CN" },
  { value: "ja", label: "日本語", htmlLang: "ja" },
];

function detectLanguage(): SiteLanguage {
  if (typeof window === "undefined") return "th";
  const local = ({"/en":"en","/zh":"zh-CN","/lo":"lo","/ja":"ja"} as const)[window.location.pathname as "/en"|"/zh"|"/lo"|"/ja"];
  if(local)return local;
  const target = new URLSearchParams(window.location.search).get("_x_tr_tl");
  if (target === "en" || target === "lo" || target === "zh-CN" || target === "ja") return target;
  return "th";
}

function translatedUrl(language: SiteLanguage) {
  const current = new URL(window.location.href);
  if (["/","/en","/lo","/zh","/ja"].includes(current.pathname)) return ({th:"/",en:"/en",lo:"/lo","zh-CN":"/zh",ja:"/ja"})[language];
  const destination = new URL(current.pathname, language === "th" ? ORIGINAL_ORIGIN : TRANSLATED_ORIGIN);



  if (language !== "th") {
    destination.searchParams.set("_x_tr_sl", "th");
    destination.searchParams.set("_x_tr_tl", language);
    destination.searchParams.set("_x_tr_hl", "th");
  }

  destination.hash = current.hash;
  return destination.toString();
}

export default function SitePreferences() {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguage] = useState<SiteLanguage>("th");

  useEffect(() => {
    const savedTheme = localStorage.getItem("trehab-theme") as Theme | null;
    const preferredTheme: Theme = savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(preferredTheme);
    document.documentElement.dataset.theme = preferredTheme;

    const currentLanguage = location.pathname.startsWith("/en/") || document.querySelector('main[lang="en"]') ? "en" : detectLanguage();
    setLanguage(currentLanguage);
    const htmlLanguage = languages.find((item) => item.value === currentLanguage)?.htmlLang ?? "th";
    document.documentElement.lang = htmlLanguage;
  }, []);

  useEffect(()=>{
    const allowed=()=>/^\/(?:$|articles(?:\/|$)|services\/|team\/|en(?:\/|$)|(?:lo|zh|ja)\/?$)/.test(location.pathname)
    if(!allowed())return
    const ref=document.referrer?new URL(document.referrer).hostname:""
    const tag=new URLSearchParams(location.search).get("utm_source")?.toLowerCase()
    const source=tag==="google_maps"||ref==="maps.google.com"?"maps":
      tag==="chatgpt.com"||/(^|\.)chatgpt\.com$/.test(ref)?"chatgpt":
      /(^|\.)perplexity\.ai$/.test(ref)?"perplexity":
      ref==="gemini.google.com"?"gemini":ref==="copilot.microsoft.com"?"copilot":
      /^(www\.)?google\.[a-z.]+$/.test(ref)?"google":ref===location.hostname?"internal":"other"
    const w=window as Window & {dataLayer?:unknown[]}
    w.dataLayer ??= []
    function record(action:string){
      if(!allowed()||navigator.doNotTrack==="1")return
      w.dataLayer?.push({event:action==="view"?"clinic_view":"clinic_contact",action,source})
      fetch("/api/clinic-stats",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,source}),keepalive:true,referrerPolicy:"no-referrer",credentials:"omit"}).catch(()=>{})
    }
    record("view")
    function track(event:MouseEvent){
      const link=event.target instanceof Element?event.target.closest("a"):null
      if(!link)return
      const action=link.protocol==="mailto:"?"email":link.protocol==="tel:"?"phone":link.hostname==="line.me"?(/จอง|นัด|book|availability|预约|予約|ນັດ/i.test(link.innerText)?"booking_click":"line"):link.hostname==="maps.app.goo.gl"?"map":""
      if(action)record(action)
    }
    document.addEventListener("click",track);
    return ()=>document.removeEventListener("click",track);
  },[]);
  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("trehab-theme", nextTheme);
  };

  const changeLanguage = (nextLanguage: SiteLanguage) => {
    setLanguage(nextLanguage);
    localStorage.setItem("trehab-language", nextLanguage);
    window.location.assign(translatedUrl(nextLanguage));
  };

  return (
    <aside className="trehab-site-preferences notranslate" aria-label="ภาษาและรูปแบบสี" translate="no">
      <label className="trehab-language-control">
        <span>Language</span>
        <select
          value={language}
          onChange={(event) => changeLanguage(event.target.value as SiteLanguage)}
          aria-label="เลือกภาษาเว็บไซต์"
          title="Language · หน้าย่อยแปลด้วย Google Translate"
        >
          {languages.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </label>
      <button
        type="button"
        className="trehab-theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "เปลี่ยนเป็นโหมดสว่าง" : "เปลี่ยนเป็นโหมดมืด"}
        aria-pressed={theme === "dark"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        <b>{theme === "dark" ? "Light" : "Dark"}</b>
      </button>
      <small>TH · EN · LO · 中文 · JA</small>
    </aside>
  );
}
