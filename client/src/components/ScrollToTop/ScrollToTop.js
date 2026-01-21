import React from 'react';
import { HiArrowUp } from 'react-icons/hi';
import { animateScroll as scroll } from 'react-scroll';
import './ScrollToTop.css';

const ScrollToTop = () => {
  const scrollToTop = () => {
    scroll.scrollToTop({
      duration: 500,
      smooth: 'easeInOutQuart'
    });
  };

  return (
    <button
      className="scroll-to-top"
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <HiArrowUp />
    </button>
  );
};

export default ScrollToTop;
