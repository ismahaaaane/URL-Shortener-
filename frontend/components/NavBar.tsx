import Image from "next/image";
import { openSans, galada } from "@/lib/fonts";
export default function NavBar() {
    return (
        <nav className="bg-[#EEE0CC] h-18 w-full border-b border-[#7B2525]/40">
            <div className=" max-w-7xl mx-auto flex justify-between items-center py-2 px-4 ">
            {/*left section*/}
                <div className="flex items-center gap-2 ">
                       <Image
                        src="/logo.png"
                        alt="Linky Logo"
                        width={50}
                        height={50}
                        className="mb-4"

                        />
                        <h1  className={`${galada.className} text-4xl font-bold text-[#5F7754] mt-3 `}>
                            Linky
                        </h1>  
                    

                </div>
            {/*right section*/}
            <div >

            </div>
                <p className={`${openSans.className}  text-m text-[#7B2525] opacity-50`}>URL Shortener </p>
            </div>
        </nav>
    )
}