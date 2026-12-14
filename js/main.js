
'use strict';

const menu = document.querySelector('#menu');
const opener = document.querySelector('[data-open]');
const closer = document.querySelector('[data-close]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 761px) and (pointer: fine)');

let smoother;
let animationContext;
let initialized = false;
let resizeTimer;

const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger);

  if (window.ScrollSmoother) {
    gsap.registerPlugin(ScrollSmoother);
  }
}

/* MENU */

function showMenu() {
  if (!menu || menu.open) return;

  menu.showModal();
  opener?.setAttribute('aria-expanded', 'true');
  smoother?.paused(true);

  if (hasGSAP && !reducedMotion.matches) {
    gsap.fromTo(
      menu.querySelectorAll('nav a'),
      {
        y: 12,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.045,
        ease: 'power2.out',
        overwrite: true
      }
    );
  }
}

function hideMenu() {
  if (!menu?.open) return;
  menu.close();
}

function onMenuClose() {
  opener?.setAttribute('aria-expanded', 'false');
  smoother?.paused(false);
}

opener?.addEventListener('click', showMenu);
closer?.addEventListener('click', hideMenu);
menu?.addEventListener('close', onMenuClose);

menu?.addEventListener('click', event => {
  if (event.target === menu) {
    hideMenu();
  }
});

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open) {
    hideMenu();
  }
});

desktop.addEventListener('change', event => {
  if (event.matches && menu?.open) {
    hideMenu();
  }
});

/* NAVIGATION */

/* NAVIGATION */

function jump(hash, animate = true) {
  const section = document.getElementById(
    hash.replace('#', '') || 'top'
  );

  if (!section) return;

  if (menu?.open) {
    hideMenu();
  }

  if (smoother) {
    smoother.scrollTo(
      section,
      animate && !reducedMotion.matches,
      'top top'
    );
  } else {
    section.scrollIntoView({
      behavior: animate && !reducedMotion.matches ? 'smooth' : 'auto',
      block: 'start'
    });
  }
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const hash = link.getAttribute('href');

    if (!hash || hash === '#') return;

    const section = document.getElementById(hash.slice(1));

    if (!section) return;

    event.preventDefault();

    if (location.hash !== hash) {
      history.pushState(null, '', hash);
    }

    jump(hash);
  });
});

window.addEventListener('popstate', () => {
  jump(location.hash || '#top', false);
});


/* HERO PARALLAX */

function createHeroParallax() {
  const portrait = document.querySelector('.portrait');
  const hero = document.querySelector('.hero');

  if (!portrait || !hero) return;

  gsap.to(portrait, {
    y: 24,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
}

/* SINGLE */

function createSingleAnimation() {
  const art = document.querySelector('.single .art');

  if (!art) return;

  gsap.fromTo(
    art,
    {
      clipPath: 'inset(0 0 10% 0)'
    },
    {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: art,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    }
  );
}

/* RELEASES ENTRANCE */

function createReleasesAnimation() {
  const items = gsap.utils.toArray('.releases .item');

  if (!items.length) return;

  gsap.fromTo(
    items,
    {
      y: 20,
      opacity: 0.7
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.055,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.releases',
        start: 'top 65%',
        toggleActions: 'play none none none'
      }
    }
  );
}

/* RELEASES PARALLAX */

function createReleasesParallax() {
  if (!desktop.matches) return;

  gsap.utils.toArray('.releases .item').forEach(item => {
    const image = item.querySelector('.art img');

    if (!image) return;

    gsap.fromTo(
      image,
      {
        yPercent: -3
      },
      {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });
}

/* CLIPS */

function createClipsAnimation() {
  const items = gsap.utils.toArray('.clips .item');

  if (!items.length) return;

  gsap.fromTo(
    items,
    {
      y: 18,
      opacity: 0.75
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.clips',
        start: 'top 65%',
        toggleActions: 'play none none none'
      }
    }
  );
}

/* ABOUT */

function createAboutAnimation() {
  const photo = document.querySelector('.bio-photo');

  if (!photo) return;

  gsap.fromTo(
    photo,
    {
      clipPath: 'inset(0 0 9% 0)'
    },
    {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: photo,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    }
  );
}

/* ABOUT PARALLAX */

function createAboutParallax() {
  const photo = document.querySelector('.bio-photo');
  const image = photo?.querySelector('img');

  if (!photo || !image) return;

  gsap.fromTo(
    image,
    {
      yPercent: -4
    },
    {
      yPercent: 4,
      ease: 'none',
      scrollTrigger: {
        trigger: photo,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );
}

/* HOVER */

function createHoverAnimations() {
  if (!desktop.matches) return;

  document.querySelectorAll('.item .art, .single .art').forEach(art => {
    const image = art.querySelector('img');

    if (!image) return;

    art.addEventListener('mouseenter', () => {
      gsap.to(image, {
        scale: 1.035,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true
      });
    });

    art.addEventListener('mouseleave', () => {
      gsap.to(image, {
        scale: 1,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: true
      });
    });
  });
}

/* ANIMATION SETUP */

function createAnimations() {
  if (!hasGSAP || reducedMotion.matches) return;

  animationContext?.revert();

  animationContext = gsap.context(() => {
    createHeroParallax();
    createSingleAnimation();
    createReleasesAnimation();
    createReleasesParallax();
    createClipsAnimation();
    createAboutAnimation();
    createAboutParallax();
    createHoverAnimations();
  });

  ScrollTrigger.refresh();
}

/* INITIALIZATION */

function initialize() {
  if (initialized) return;
  initialized = true;

  const initialHash = location.hash;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  if (!initialHash) {
    window.scrollTo(0, 0);
  }

  if (
    hasGSAP &&
    window.ScrollSmoother &&
    desktop.matches &&
    !reducedMotion.matches
  ) {
    smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 0.85,
      smoothTouch: 0,
      effects: false,
      normalizeScroll: false
    });
  }

  if (hasGSAP && !reducedMotion.matches) {
    createAnimations();
  }

  if (initialHash) {
    requestAnimationFrame(() => {
      jump(initialHash, false);
    });
  } else {
    smoother?.scrollTo(0, false);
  }
}

/* RESIZE */

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);

  resizeTimer = setTimeout(() => {
    if (!hasGSAP) return;

    ScrollTrigger.refresh();
  }, 200);
});

/* REDUCED MOTION */

reducedMotion.addEventListener('change', event => {
  if (!hasGSAP) return;

  if (event.matches) {
    animationContext?.revert();
    animationContext = undefined;

    smoother?.kill();
    smoother = undefined;

    initialized = false;
    window.scrollTo(0, 0);
  } else {
    initialized = false;
    initialize();
  }
});

/* START */

window.addEventListener('load', initialize, {
  once: true
});
