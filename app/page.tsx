"use client";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import Capabilities from "@/components/Capabilities";
import Founder from "@/components/Founder";
import ZBackdrop from "@/components/ZBackdrop";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <ZBackdrop />
      <main>
        <Hero />
        <Services />
        <Approach />
        <Capabilities />
        <Founder />
      </main>
      <Footer />
    </MotionConfig>
  );
}
