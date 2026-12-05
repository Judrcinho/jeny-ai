import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AutomationCases } from "@/components/AutomationCases";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AutomationCases />
        <About />
        <Contact />
      </main>
      <footer>
        Jeny · Small business automation · Northern Beaches, Sydney
      </footer>
    </>
  );
}
