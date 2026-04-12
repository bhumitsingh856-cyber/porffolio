'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Footer from '@/components/Footer';
import Assistant from '@/components/Assistant';

export default function Home() {
  return (
    <main className="w-full font-mono bg-[#07080f]">
      <Navbar />
      <Assistant />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Skills />
      <Footer />
    </main>
  );
}
