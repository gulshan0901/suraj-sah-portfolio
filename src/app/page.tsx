import { Box } from '@mui/material';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Credentials from '@/components/Credentials';
import Experience from '@/components/Experience';
import Expertise from '@/components/Expertise';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';

export default function Home() {
  return <><a href="#main-content" className="skip-link">Skip to content</a><Header /><Box component="main" id="main-content"><Hero /><About /><Expertise /><Experience /><Credentials /><Contact /></Box><Footer /></>;
}
