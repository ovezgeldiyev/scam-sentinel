import { Route, Routes } from "react-router-dom";
import Landing from "./landing/landing";
import Header from "./base/header/header";
import Footer from "./base/footer/footer";
import Lenis from "lenis";
import "@/assets/css/main.scss";
import { useEffect } from "react";
function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  });
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </main>
      <div className="anchor" id="contact"></div>
      <Footer />
    </>
  );
}

export default App;
