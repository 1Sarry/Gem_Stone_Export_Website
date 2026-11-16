
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout.jsx'
import ScrollToTop from '../components/ScrollToTop.jsx'
import Home from '../pages/Home/Home.jsx'
import Gemstones from '../pages/Gemstones/Gemstones.jsx'
import CategoryDetails from '../pages/CategoryDetails/CategoryDetails.jsx'
import ProductDetails from '../pages/ProductDetails/ProductDetails.jsx'
import About from '../pages/About/About.jsx'
import ExportProcess from '../pages/ExportProcess/ExportProcess.jsx'
import Contact from '../pages/Contact/Contact.jsx'
import PrivacyPolicy from '../pages/PrivacyPolicy/PrivacyPolicy.jsx'
import NotFound from '../pages/NotFound/NotFound.jsx'

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gemstones" element={<Gemstones />} />

          <Route
            path="/gemstones/category/:slug"
            element={<CategoryDetails />}
          />

          <Route
            path="/gemstones/product/:slug"
            element={<ProductDetails />}
          />

          <Route path="/about" element={<About />} />

          <Route path="/export-process" element={<ExportProcess />} />

          <Route path="/contact" element={<Contact />} />

          {/* <Route path="/privacy-policy" element={<PrivacyPolicy />} /> */}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
