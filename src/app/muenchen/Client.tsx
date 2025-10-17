"use client";

import React from "react";
import styles from "./Muenchen.module.css";
import Hero from "./components/Hero";
import About from "@/components/About/About";
import Leistungen from "@/components/Leistungen/Leistungen";
import ProjectShowcase from "@/components/ProjectShowcase/ProjectShowcase";
import Proces from "@/components/Proces/Process";
import TechStack from "@/components/Technologies/Technologies";
import FAQMuenchen from "./components/FAQMuenchen";
import WarumAgWebdev from "../webdesign/components/WarumAgWebdev/WarumAgWebdev";
import Testimonials from "@/components/Testimonials/Testimonials";
import PricingCTA from "../webdesign/components/PricingCTA/PricingCTA";
import CTASection from "@/components/CTASection/CTASection";
import BlogCTA from "@/components/BlogCTA/BlogCTA";
import BenefitsSection from "@/components/BenefitsSection/BenefitsSection";
export default function Client() {
  return (
    <main className={styles.page}>
      <Hero />
      <About />
      <Leistungen />
      <Proces />
      <ProjectShowcase />
      <TechStack />
      <WarumAgWebdev />
      <FAQMuenchen />
      <PricingCTA />
      <Testimonials />
      <CTASection />
      <BenefitsSection />
      <BlogCTA />
    </main>
  );
}
