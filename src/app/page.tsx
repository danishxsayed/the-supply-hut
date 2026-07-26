import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Categories from "@/components/Categories";
import WhoWeHelp from "@/components/WhoWeHelp";
import SourcingForm from "@/components/SourcingForm";
import DetailedRFQ from "@/components/DetailedRFQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Categories />
        <SourcingForm />
        <WhoWeHelp />
        <DetailedRFQ />
      </main>
      <Footer />
    </>
  );
}
