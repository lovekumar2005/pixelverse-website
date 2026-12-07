
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import About from "./pages/About";
import Services from "./pages/Services";
import ChatFlow from "./pages/services/ChatFlow";
import ClickStudio from "./pages/services/ClickStudio";
import WebCraft from "./pages/services/WebCraft";
import GameZone from "./pages/services/GameZone";
import PrintLab from "./pages/services/PrintLab";
import WhyChooseUs from "./pages/WhyChooseUs";
import Contact from "./pages/Contact";
import Chatbot from "./components/Chatbot";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/chatflow" element={<ChatFlow />} />
        <Route path="/services/clickstudio" element={<ClickStudio />} />
        <Route path="/services/webcraft" element={<WebCraft />} />
        <Route path="/services/gamezone" element={<GameZone />} />  
        <Route path="/services/printlab" element={<PrintLab />} />
        <Route path="/services/gamezone" element={<GameZone />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
