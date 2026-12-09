import { Header } from "@/components/zarys/Header";
import { Hero } from "@/components/zarys/Hero";
import { Solutions } from "@/components/zarys/Solutions";
import { Team } from "@/components/zarys/Team";
import { Story } from "@/components/zarys/Story";
import { Ambitions } from "@/components/zarys/Ambitions";
import { Products } from "@/components/zarys/Products";
import { Contact } from "@/components/zarys/Contact";
import { Footer } from "@/components/zarys/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Solutions />
        <Team />
        <Story />
        <Ambitions />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
