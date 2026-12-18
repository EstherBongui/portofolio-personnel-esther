import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Certification from "./components/Certification";
import Projects from "./components/Projects";
import Awards from "./components/Awards";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Certification />
        <Skills />
        <Projects />
        <Awards />
        <Experience />
      </main>
      <Footer />
    </div>
    </LanguageProvider>
);
}
