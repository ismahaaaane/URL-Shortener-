import { openSans, galada} from "@/lib/fonts";
export default function Footer () {
    return(
        <footer className={`${openSans.className} bg-[#EEE0CC] h-18 w-full border-t border-[#7B2525]/40 flex flex-col justify-center items-center mt-30`}>
            <p className={`${openSans.className} text-[#5F7754]/50 text-sm font-semibold text-center`}>     code alpha internship </p>
            <p className={`${openSans.className} text-[#5F7754]/50 text-sm font-semibold text-center`}>Aya ismahane kharcha © 2026</p>
                 

        </footer>
    )
}