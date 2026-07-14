"use client";
import {useState} from "react";

import Navbar from "../components/NavBar";
import Hero from "../components/hero";
import ResultCard from "../components/resultcard";
import Footer from "../components/footer";

export default function Home() {
  const [shortUrl, setShortUrl] = useState("");
  return (
    <main className="min-h-screen bg-[#EEE0CC]">
      
      <Navbar />

      <Hero setShortUrl = {setShortUrl}/>

      {shortUrl && 
      <ResultCard shortUrl={shortUrl} />}

      <Footer/>

    </main>
  );
}