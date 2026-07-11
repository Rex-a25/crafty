import Header from "../components/Header";
import Hero from "../components/Hero";
import Capability from "../components/Capability";
import Portfolio from "../components/Portfolio";
import Packages from "../components/Packages";
import Network from "../components/Network";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <Capability />
        <Portfolio />
        <Packages />
        <Network />
        <Contact />
      </main>
    </div>
  );
}


