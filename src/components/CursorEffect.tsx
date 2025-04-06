import React, { useEffect } from 'react';

const CursorEffect = () => {
  useEffect(() => {
    // Check if device is mobile or tablet - disable cursor effect for these devices
    const isMobile = window.innerWidth < 1024;
    if (isMobile) return; // Don't initialize cursor effect on mobile

    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    const cursorDot = document.createElement('div');
    cursorDot.classList.add('custom-cursor-dot');
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Smooth cursor animation
    const animateCursor = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      
      cursorX += dx * 0.2;
      cursorY += dy * 0.2;
      
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      
      requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', moveCursor);
    animateCursor();

    // Enhanced hover effects
    const addHoverEffects = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, input, [role="button"], [role="link"]'
      );
      
      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
          cursor.classList.add('cursor-hover');
        });
        
        element.addEventListener('mouseleave', () => {
          cursor.classList.remove('cursor-hover');
        });
      });
    };

    addHoverEffects();
    const observer = new MutationObserver(addHoverEffects);
    observer.observe(document.body, { childList: true, subtree: true });

    // Also disable cursor effect if window is resized to mobile size
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        document.body.removeChild(cursor);
        document.body.removeChild(cursorDot);
        document.removeEventListener('mousemove', moveCursor);
        observer.disconnect();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('resize', handleResize);
      if (document.body.contains(cursor)) document.body.removeChild(cursor);
      if (document.body.contains(cursorDot)) document.body.removeChild(cursorDot);
      observer.disconnect();
    };
  }, []);

  return null;
};

export default CursorEffect;