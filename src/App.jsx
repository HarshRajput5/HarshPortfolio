import React, { useEffect } from 'react';
import './App.css';
import MainLayout from './layouts/MainLayout';
import { resetScroll } from './lib/scroll';
import Home from './pages/Home';
import Service from './pages/Service';
import Project from './pages/Project';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from './hooks/useReducedMotion';

function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (!state?.scrollTo && !resetScroll()) window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
}

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Service />} />
        <Route path="/projects" element={<Project />} />
      </Routes>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/skills" element={<Service />} />
          <Route path="/projects" element={<Project />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <MainLayout>
        <AnimatedRoutes />
      </MainLayout>
    </Router>
  );
}

export default App;
