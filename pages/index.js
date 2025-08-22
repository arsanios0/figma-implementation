import Head from "next/head";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Footer from "@/components/Footer";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Home() {
  return (
    <>
      <Head>
        <title>Figma Page — Implementation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="High-fidelity implementation of the Figma page with animations." />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Navbar />

        <motion.main
          variants={container}
          initial="hidden"
          animate="show"
          className="container-p max-w-7xl mx-auto"
        >
          {/* HERO */}
          <Hero />

          {/* FEATURE SECTIONS (replace content to match Figma) */}
          <Section
            eyebrow="Features"
            title="Beautifully animated components"
            text="Subtle motion enhances clarity. Elements fade and slide into view on scroll with spring physics tuned for responsiveness."
            cta={{ label: "Get Started", href: "#get-started" }}
          />

          <Section
            reverse
            eyebrow="Performance"
            title="Motion that feels fast"
            text="Animations run at 60fps and only trigger when visible. We keep the motion minimal and purposeful."
            items={[
              "Staggered entrance",
              "Hover/tap micro-interactions",
              "Accessible focus states",
            ]}
          />

          <Section
            eyebrow="Theming"
            title="Light & Dark mode"
            text="Automatic theme detection with a manual toggle. Colors, shadows, and illustrations adapt smoothly."
          />
        </motion.main>

        <Footer />
      </div>
    </>
  );
}
