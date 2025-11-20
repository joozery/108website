import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import Promotions from '@/components/Promotions';
import FeaturedProducts from '@/components/FeaturedProducts';
import Events from '@/components/Events';
import MoreProducts from '@/components/MoreProducts';
import About from '@/components/About';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import SectionAnimator from '@/components/SectionAnimator';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>108 Alu-Net - อลูมิเนียมและตาข่ายคุณภาพสูง</title>
        <meta name="description" content="ผู้เชี่ยวชาญด้านอลูมิเนียมและตาข่ายกันยุง บานประตู หน้าต่าง คุณภาพสูง ราคายุติธรรม พร้อมบริการติดตั้งโดยช่างมืออาชีพ" />
        <meta name="keywords" content="อลูมิเนียม, ตาข่ายกันยุง, บานประตู, หน้าต่าง, 108 Alu-Net" />
      </Helmet>
      
      <Hero />
      <SectionAnimator><Promotions /></SectionAnimator>
      <SectionAnimator><FeaturedProducts /></SectionAnimator>
      <SectionAnimator><Events /></SectionAnimator>
      <SectionAnimator><MoreProducts /></SectionAnimator>
      <About />
      <SectionAnimator><Blog /></SectionAnimator>
      <SectionAnimator><CTA /></SectionAnimator>
    </>
  );
};

export default Home;