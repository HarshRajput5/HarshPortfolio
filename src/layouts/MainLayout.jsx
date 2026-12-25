import React from 'react';
import Navbar from '../components/home/Navbar';
import Footer from '../Footer';
import IntroOverlay from '../components/IntroOverlay';
import SmoothScroll from '../components/SmoothScroll';
import ScrollProgress from '../components/ScrollProgress';
import CustomCursor from '../components/CustomCursor';
import MagneticHover from '../components/MagneticHover';
import Card3DTilt from '../components/Card3DTilt';
import ScrollStorytelling from '../components/ScrollStorytelling';

const MainLayout = ({ children }) => {
  return (
    <SmoothScroll>
      <div className="main-layout">
        <CustomCursor />
        <MagneticHover />
        <Card3DTilt />
        <ScrollStorytelling />
        <IntroOverlay />
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default MainLayout; 