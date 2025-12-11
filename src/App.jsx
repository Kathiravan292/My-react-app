import React from 'react'
import Navebar from "../src/assets/Navebar"
import Header from './assets/Header'
import Second from "./assets/Second"
import Detail from "./assets/Detail"
import Third from "./assets/Third"
import Service from "./assets/Service"
import IndustrySection from "./assets/IndustrySection";
import FinalSection from "./assets/FinalSection"






const App = () => {
  const industryData = [
    {
      icon: "🏦",
      title: "Banking & Insurance",
      desc: "Secure, compliant infrastructure",
      color: "linear-gradient(180deg, #ff3a3a, #b80000)",
    },
    {
      icon: "🛒",
      title: "E-commerce & Retail",
      desc: "Scalable customer experiences",
      color: "linear-gradient(180deg, #4a6bff, #001aff)",
    },
    {
      icon: "📡",
      title: "Telecom",
      desc: "High-performance networks",
      color: "linear-gradient(180deg, #2ecc71, #0f8a3b)",
    },
    {
      icon: "🏭",
      title: "Manufacturing",
      desc: "Digital transformation",
      color: "linear-gradient(180deg, #ff4b4b, #c61bd1)",
    },
    {
      icon: "💓",
      title: "Healthcare & Technology",
      desc: "Innovation & reliability",
      color: "linear-gradient(180deg, #4a6bff, #2ecc71)",
    },
  ];
  return (
     <>
      <Navebar />
      <Header />
      <Second/>
      <Third/>
      <Detail/>
      <Service/>
      


      <IndustrySection data={industryData} />
      <FinalSection/>

      
    </>
  )
}

export default App