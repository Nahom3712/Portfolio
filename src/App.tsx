import Header from "./components/Portfolio/Header";
import Home from "./components/Portfolio/Home";
import ParticleCanvas from "./components/Portfolio/Canvas";
import About from "./components/Portfolio/About";
import Projects from "./components/Portfolio/Projects";
import Footer from "./components/Portfolio/Footer";

function App() {
  return (
    <div style={{background: "linear-gradient(rgb(35, 35, 35), black)", overflow: "hidden", position: "relative", zIndex: 0}}>
      <ParticleCanvas/>
      <Header />
      <Home/>
      <About/>
      <Projects/>
      <Footer></Footer>
    </div>
  );
}

export default App;
