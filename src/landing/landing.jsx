import About from "./components/about";
import Hero from "./components/hero";
import Pricing from "./components/pricing";
import Reason from "./components/reason";
import Roadmap from "./components/roadmap";

export default function Landing() {
  return (
    <>
      <div className="anchor" id="home"></div>
      <Hero />
      <div className="anchor" id="about"></div>
      <About />
      <div className="anchor" id="features"></div>
      <Reason />
      <div className="anchor" id="roadmap"></div>
      <Roadmap />
      <div className="anchor" id="pricing"></div>
      <Pricing />
    </>
  );
}
