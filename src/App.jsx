import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import {
  Certifications,
  Audiences,
  Expertise,
  About,
  Process,
} from "./components/Sections.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Certifications />
        <Audiences />
        <Expertise />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
