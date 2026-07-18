import Home1 from "./Components/Home1";
import Navbar from "./Components/Navbar";
import Contact from "./Components/Contact";

import Home from "./Components/routes/Home";
import PopularService from "./Components/PopularService";
import Footer from "./Components/Footer";
import About from "./Components/routes/About";
import Contact2 from "./Components/routes/Contact2";
import Services from "./Components/routes/Services";






import { Routes, Route } from "react-router-dom";
import Pricing from "./Components/routes/Pricing";

function App() {

  return (
    <>
      <div >
        <Navbar />
      </div >


      <Routes>

        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/Services"
          element={<Services />}
        />

        <Route path="/Contact2" element={<Contact2 />} />
        <Route path="/About" element={<About />} />


        <Route path="/Pricing" element={<Pricing />} />



      </Routes>




      <Home1 />
      <br />
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <PopularService />
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-4">



        <div className="  w-full lg:w-1/4">
          <Contact />
        </div>
      </div >

      {/* 
      <Route path="/Services" element={<Service />} /> */}




      < Footer />




    </>
  )
}
export default App;

