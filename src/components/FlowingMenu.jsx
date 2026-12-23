import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './FlowingMenu.css';

function FlowingMenu({
  items = [],
  speed = 15,
  textColor = '#fff',
  bgColor = '#120F17',
  marqueeBgColor = '#fff',
  marqueeTextColor = '#120F17',
  borderColor = '#fff'
}) {
  return (
    <div className="menu-wrap" style={{ backgroundColor: bgColor }}>
      <nav className="menu">
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            index={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
          />
        ))}
      </nav>
    </div>
  );
}

function MenuItem({ index, link, text, image, speed, textColor, marqueeBgColor, marqueeTextColor, borderColor }) {
  const itemRef = useRef(null);
  const marqueeRef = useRef(null);
  const marqueeInnerWrapRef = useRef(null);
  const marqueeInnerRef = useRef(null);
  const animationRef = useRef(null);
  const [repetitions, setRepetitions] = useState(4);

  const animationDefaults = { duration: 1.15, ease: 'power3.inOut', overwrite: 'auto' };

  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return;

      const marqueeContent = marqueeInnerRef.current.querySelector('.marquee__part');
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      const viewportWidth = window.innerWidth;

      if (contentWidth === 0) return;

      const needed = Math.ceil(viewportWidth / contentWidth) + 2;
      setRepetitions(Math.max(4, needed));
    };

    // Calculate on initial load and resize
    const timer = setTimeout(calculateRepetitions, 100);
    window.addEventListener('resize', calculateRepetitions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateRepetitions);
    };
  }, [text, image]);

  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return;

      const marqueeContent = marqueeInnerRef.current.querySelector('.marquee__part');
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      if (contentWidth === 0) return;

      if (animationRef.current) {
        animationRef.current.kill();
      }

      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
        paused: true
      });
    };

    const timer = setTimeout(setupMarquee, 150);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [text, image, repetitions, speed]);

  const handleMouseEnter = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerWrapRef.current) return;
    const isEven = index % 2 === 0;
    const startX = isEven ? '101%' : '-101%';
    const counterX = isEven ? '-101%' : '101%';
    const linkEl = itemRef.current.querySelector('.menu__item-link');

    gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current, linkEl]);

    if (animationRef.current) {
      animationRef.current.play();
    }

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { x: startX, y: '0%' }, 0)
      .set(marqueeInnerWrapRef.current, { x: counterX, y: '0%' }, 0)
      .to([marqueeRef.current, marqueeInnerWrapRef.current], { x: '0%' }, 0)
      .to(linkEl, { opacity: 0, duration: 0.6 }, 0);
  };

  const handleMouseLeave = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerWrapRef.current) return;
    const isEven = index % 2 === 0;
    const exitX = isEven ? '101%' : '-101%';
    const counterX = isEven ? '-101%' : '101%';
    const linkEl = itemRef.current.querySelector('.menu__item-link');

    gsap.killTweensOf([marqueeRef.current, marqueeInnerWrapRef.current, linkEl]);

    if (animationRef.current) {
      animationRef.current.pause();
    }

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { x: exitX }, 0)
      .to(marqueeInnerWrapRef.current, { x: counterX }, 0)
      .to(linkEl, { opacity: 1, duration: 0.6 }, 0);
  };

  return (
    <div
      className="menu__item"
      ref={itemRef}
      style={{ borderColor }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a
        className="menu__item-link"
        href={link}
        style={{ color: textColor }}
      >
        {text}
      </a>
      <div className="marquee" ref={marqueeRef} style={{ backgroundColor: marqueeBgColor }}>
        <div className="marquee__inner-wrap" ref={marqueeInnerWrapRef}>
          <div className="marquee__inner" ref={marqueeInnerRef} aria-hidden="true">
            {[...Array(repetitions)].map((_, idx) => (
              <div className="marquee__part" key={idx} style={{ color: marqueeTextColor }}>
                <span>{text}</span>
                <div className="marquee__img" style={{ backgroundImage: `url(${image})` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;
