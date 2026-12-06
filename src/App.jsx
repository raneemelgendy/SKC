import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import PageHero from './components/PageHero.jsx';
import { T, useLang } from './i18n.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Packages from './pages/Packages.jsx';
import Industries from './pages/Industries.jsx';
import WhySKC from './pages/WhySKC.jsx';
import HowWeWork from './pages/HowWeWork.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';

function NotFound() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={T.common.notFound} />
      <div className="container-x py-12"><Link to="/" className="btn-navy">{t(T.common.backHome)}</Link></div>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="packages" element={<Packages />} />
        <Route path="industries" element={<Industries />} />
        <Route path="why-skc" element={<WhySKC />} />
        <Route path="how-we-work" element={<HowWeWork />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Legal kind="privacy" />} />
        <Route path="terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
