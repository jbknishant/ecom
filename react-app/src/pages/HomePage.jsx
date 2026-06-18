import Navbar       from '../components/Navbar.jsx';
import Hero         from '../components/Hero.jsx';
import Stats        from '../components/Stats.jsx';
import Products     from '../components/Products.jsx';
import TopSelling   from '../components/TopSelling.jsx';
import Vendors      from '../components/Vendors.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Footer       from '../components/Footer.jsx';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Products />
      <TopSelling />
      <Vendors />
      <Testimonials />
      <Footer />
    </>
  );
}
