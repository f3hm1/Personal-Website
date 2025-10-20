import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import HeroView from '@/views/HeroView';
import AboutView from '@/views/AboutView';
import SkillsView from '@/views/SkillsView';
import PortfolioView from '@/views/PortfolioView';
import ExperienceView from '@/views/ExperienceView';
import TestimonialsView from '@/views/TestimonialsView';
import ContactView from '@/views/ContactView';

export default function Page(){
  return (
    <main className='scroll-smooth'>
      <Navbar />
      <div className='pt-20'>
        <section id='hero'><HeroView /></section>
        <section id='about'><AboutView /></section>
        <section id='skills'><SkillsView /></section>
        <section id='portfolio'><PortfolioView /></section>
        <section id='experience'><ExperienceView /></section>
        <section id='testimonials'><TestimonialsView /></section>
        <section id='contact'><ContactView /></section>
      </div>
      <Footer />
    </main>
  );
}
