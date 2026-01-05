import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./common/Footer.tsx"
import Header from "./common/Header"
import Home from "./Pages/Home.tsx"
import About from "./Pages/About.tsx"
import Franchise from "./Pages/Franchise.tsx"
import Products from "./Pages/Products.tsx"
import Locations from "./Pages/Locations.tsx"
import Contact from "./Pages/Contact.tsx"
import ScrollToTop from "./common/ScrollToTop.tsx"
import Error from "./components/Error.tsx"
import { ToastContainer } from "react-toastify"

const App = () => {
  return (
    <>
      <BrowserRouter>
      <ToastContainer/>
        <Header />
   <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/products" element={<Products />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/*" element={<Error/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>

    </>
  )
}

export default App