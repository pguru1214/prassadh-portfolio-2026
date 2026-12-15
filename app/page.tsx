import { homeJsonLd, JsonLdString } from "../lib/site";
import { About } from "../components/home/about";
import { Capabilities } from "../components/home/capabilities";
import { Contact, Experience, Footer, Toolkit } from "../components/home/closing";
import { Header } from "../components/home/header";
import { Hero } from "../components/home/hero";
import { Intro } from "../components/home/intro";
import { Work } from "../components/home/work";

export default function Home() {
  return (
    <div className="gp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(homeJsonLd()) }} />
      <Intro />
      <div className="gp-grain" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Capabilities />
        <Work />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
