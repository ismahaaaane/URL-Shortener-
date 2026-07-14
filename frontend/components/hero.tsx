import {Open_Sans} from "next/font/google";
import UrlForm from "./urlForm";
import { openSans, galada} from "@/lib/fonts";

type HeroProps = { 
    setShortUrl: React.Dispatch<React.SetStateAction<string>>;
}


export default function Hero({setShortUrl}: HeroProps) {
    return (
        <section className=" bg-[#EEE0CC] flex flex-col  justify-initial px-4 py-5 ml-16">
            <p className={`${openSans.className} text-m mt-9 mb-4 text-[#7B2525]/50 tracking-wider uppercase`}> PASTE.SHORTEN. SHARE.</p>
            <h1 className={`${openSans.className} text-6xl md:text-7xl mb-4 text-[#5F7754]`} >MAKE&nbsp;&nbsp;&nbsp;IT</h1>
            <h1 className={`${openSans.className} text-6xl md:text-7xl tracking-wider  mb-4 text-[#7B2525]`} >SHORTER.</h1>
            <UrlForm setShortUrl={setShortUrl}/>

            
        </section>
    )
}

