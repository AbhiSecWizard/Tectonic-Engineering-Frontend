import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import PageLoader from "./components/PageLoader";
import Footer from "./components/Footer";
import Sectors from "./components/Sectors";
import ProjectDetails from "./components/ProjectDetails";
import BlogDetail from "./components/BlogDetail";
import Home from "./pages/Home";
import About from "./pages/About";
import AboutTeam from "./pages/AboutTeam";
import IntroductionAbout from "./pages/IntroductionAbout";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Projects from "./pages/Projects";
import Career from "./pages/Career";
import Clients from "./pages/Clients";
import Blog from "./pages/Blog";
import Gallery from "./pages/Gallery";
import ContactUs from "./pages/ContactUs";

// Old /service/... links (bookmarks, Google results) still work.
const OLD_SERVICE_REDIRECTS = [
  ["structural-designing-drafting", "structural-design-drafting"],
  ["peer-review-value-engineering", "structural-peer-review"],
  ["structural-audit-repair", "structural-audit"],
  ["structural-steel-detailing", "structural-steel-detailing"],
];

function App() {
  return (
    <BrowserRouter>
      <PageLoader />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* About */}
        <Route path="/about" element={<About />} />
        <Route path="/about/about-team" element={<AboutTeam />} />
        <Route path="/about/about-introduction" element={<IntroductionAbout />} />

        {/* Services */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        {OLD_SERVICE_REDIRECTS.map(([from, to]) => (
          <Route
            key={from}
            path={`/service/${from}`}
            element={<Navigate to={`/services/${to}`} replace />}
          />
        ))}

        {/* Projects */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />

        <Route path="/sectors" element={<Sectors />} />
        <Route path="/career" element={<Career />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;