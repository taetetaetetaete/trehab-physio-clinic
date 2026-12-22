import Home from "./home-client"
import {langs} from "./clinic"
export const metadata={alternates:{canonical:"/",languages:langs}}
export default function Page(){return <Home/>}