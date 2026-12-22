import type { Metadata } from "next";
import "./globals.css";
import "./directory.css";
import SitePreferences from "./site-preferences";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.trehabphysio.com"),
  title: "TREHAB Physiotherapy Clinic | คลินิกกายภาพบำบัด เชียงราย",
  description: "ธรีแฮป คลินิกกายภาพบำบัดเชียงราย บ้านหัวฝาย ดูแลอาการปวดคอ บ่า ไหล่ ปวดหลัง บาดเจ็บจากกีฬา และฟื้นฟูหลังผ่าตัด มีบริการที่บ้าน นัดผ่าน LINE @trehab",
  icons: { icon: "/assets/trehab-logo-current.svg" },
  openGraph: { title:"TREHAB Physiotherapy Clinic | คลินิกกายภาพบำบัด เชียงราย", description:"ดูแลอาการปวด การบาดเจ็บจากกีฬา และ Sports Rehabilitation โดยนักกายภาพบำบัด", type:"website", locale:"th_TH", url:"/" },
};

const localBusinessData = {"@context":"https://schema.org","@type":["MedicalClinic","LocalBusiness"],"@id":"https://www.trehabphysio.com/#clinic",name:"ธรีแฮปคลินิกกายภาพบำบัด",alternateName:"TREHAB Physiotherapy Clinic",url:"https://www.trehabphysio.com",telephone:"+66-92-939-0919",email:"trehab@welkub.com",address:{"@type":"PostalAddress",streetAddress:"บ้านหัวฝาย ตำบลรอบเวียง",addressLocality:"อำเภอเมืองเชียงราย",addressRegion:"เชียงราย",addressCountry:"TH"},hasMap:"https://maps.app.goo.gl/NsX5Si1m41ZtNC5F7",openingHoursSpecification:[{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday"],opens:"16:45",closes:"21:00"},{"@type":"OpeningHoursSpecification",dayOfWeek:["Saturday","Sunday"],opens:"07:00",closes:"21:00"}]};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('trehab-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(localBusinessData)}}/><SitePreferences/>{children}</body>
    </html>
  );
}
