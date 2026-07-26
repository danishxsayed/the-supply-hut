import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SourcingServiceCheckout from "@/components/SourcingServiceCheckout";

export const metadata = {
  title: "Premium Sourcing Services - The Supply Hut",
  description: "Complete your premium sourcing request. Get dedicated search, supplier verification, and negotiations for a low one-time service fee.",
};

export default function SourcingServicePage() {
  return (
    <>
      <Header />
      <main className="pt-24 bg-light">
        <SourcingServiceCheckout />
      </main>
      <Footer />
    </>
  );
}
