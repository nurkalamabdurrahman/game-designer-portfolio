(() => {
  'use strict';

  // =========================================================
  // 1. AUDIO ENGINE (Local WAV Assets: Slash Scroll SFX + Calm Ambient BGM)
  // =========================================================
  const musicToggle = document.getElementById('music-toggle');
  const iconOn = document.getElementById('icon-music-on');
  const iconOff = document.getElementById('icon-music-off');

  const bgmAudio = new Audio('./assets/audio/ambient-calm.wav');
  bgmAudio.loop = true;
  bgmAudio.volume = 0.25;
  bgmAudio.preload = 'auto';

  const slashBase = new Audio('./assets/audio/scroll-slash.wav');
  slashBase.volume = 0.38;
  slashBase.preload = 'auto';

  // Aktif dari awal sesuai konfigurasi UI
  let isMusicPlaying = true;
  let hasStartedOnGesture = false;
  let isUnlockingAudio = false;

  const unlockEvents = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];

  const removeUnlockListeners = () => {
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, unlockAudioOnFirstGesture);
    });
  };

  const playSlashSFX = () => {
    const sfx = slashBase.cloneNode();
    sfx.volume = 0.38;
    sfx.play().catch(() => {});
  };

  const updateMusicButtonUI = (active) => {
    if (!musicToggle) return;
    musicToggle.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (iconOn) iconOn.classList.toggle('hidden', !active);
    if (iconOff) iconOff.classList.toggle('hidden', active);

    if (active) {
      musicToggle.classList.add('bg-amber/20', 'border-amber/50', 'text-amber');
      musicToggle.classList.remove('bg-[#0b0e17]/80', 'border-ivory/15', 'text-ash');
    } else {
      musicToggle.classList.remove('bg-amber/20', 'border-amber/50', 'text-amber');
      musicToggle.classList.add('bg-[#0b0e17]/80', 'border-ivory/15', 'text-ash');
    }
  };

  const setMusicState = (play) => {
    isMusicPlaying = play;
    updateMusicButtonUI(play);
    if (play) {
      bgmAudio.play().then(() => {
        hasStartedOnGesture = true;
        removeUnlockListeners();
      }).catch(() => {});
    } else {
      bgmAudio.pause();
    }
  };

  function unlockAudioOnFirstGesture(e) {
    if (hasStartedOnGesture || !isMusicPlaying || isUnlockingAudio) return;
    if (musicToggle && e && e.target instanceof Node && musicToggle.contains(e.target)) return;

    isUnlockingAudio = true;
    bgmAudio.play().then(() => {
      hasStartedOnGesture = true;
      removeUnlockListeners();
    }).catch(() => {}).finally(() => {
      isUnlockingAudio = false;
    });
  }

  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, unlockAudioOnFirstGesture, { passive: true });
  });

  // Coba putar langsung saat halaman dimuat; jika diblokir kebijakan autoplay browser,
  // musik otomatis mulai pada interaksi pertama pengguna.
  setMusicState(true);

  if (musicToggle) {
    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      hasStartedOnGesture = true;
      removeUnlockListeners();
      setMusicState(!isMusicPlaying);
    });
  }

  // =========================================================
  // 1B. OPENING TRANSITION & LOADING PROGRESS
  // =========================================================
  const preloader = document.getElementById('site-preloader');
  const preloaderBarFill = document.getElementById('preloader-bar-fill');
  const preloaderPercent = document.getElementById('preloader-percent');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isPreloaderActive = Boolean(preloader && !prefersReducedMotion.matches);

  if (preloader) {
    if (prefersReducedMotion.matches) {
      preloader.remove();
      isPreloaderActive = false;
    } else {
      const startTime = performance.now();
      const MIN_DISPLAY_MS = 1050;
      const MAX_WAIT_MS = 2800;
      let pageLoaded = document.readyState === 'complete';
      let hasFinished = false;

      if (!pageLoaded) {
        window.addEventListener('load', () => {
          pageLoaded = true;
        }, { once: true });
      }

      const finishPreloader = () => {
        if (hasFinished) return;
        hasFinished = true;
        if (preloaderBarFill) preloaderBarFill.style.width = '100%';
        if (preloaderPercent) preloaderPercent.textContent = '100%';

        requestAnimationFrame(() => {
          preloader.classList.add('is-loaded');
          isPreloaderActive = false;
          setTimeout(() => {
            preloader.remove();
          }, 1150);
        });
      };

      const tickPreloader = (now) => {
        if (hasFinished) return;
        const elapsed = now - startTime;
        const minProgress = Math.min(elapsed / MIN_DISPLAY_MS, 1);

        // Sebelum halaman selesai dimuat, progress berhenti halus di ~92%
        const targetRatio = pageLoaded ? minProgress : Math.min(minProgress * 0.92, 0.92);
        const pct = Math.round(targetRatio * 100);

        if (preloaderBarFill) preloaderBarFill.style.width = `${pct}%`;
        if (preloaderPercent) preloaderPercent.textContent = `${String(pct).padStart(2, '0')}%`;

        if ((pageLoaded && elapsed >= MIN_DISPLAY_MS) || elapsed >= MAX_WAIT_MS) {
          finishPreloader();
          return;
        }
        requestAnimationFrame(tickPreloader);
      };

      requestAnimationFrame(tickPreloader);
    }
  }

  // =========================================================
  // 2. DECK STEPPER & PARALLAX ENGINE
  // =========================================================
  if (prefersReducedMotion.matches) return;

  const screens = Array.from(document.querySelectorAll('.screen-layer'));
  const navButtons = document.querySelectorAll('.nav-link[data-nav-group]');
  const dotButtons = document.querySelectorAll('.step-dot[data-step]');

  const heroLayers = {
    l0: document.getElementById('hero-l0'),
    l1: document.getElementById('hero-l1'),
    l2: document.getElementById('hero-l2'),
    l3: document.getElementById('hero-l3'),
  };

  let currentStep = 0;
  let isTransitioning = false;
  let transitionTimer = null;
  const LOCK_DURATION = 850;

  const updateScreenState = (screen, idx) => {
    const content = screen.querySelector('.screen-content');
    const banner = screen.querySelector('.project-banner-wrap');

    if (idx < currentStep) {
      screen.style.transform = 'translate3d(0, -6%, 0) scale(0.94)';
      screen.style.opacity = '0.35';
      screen.style.pointerEvents = 'none';
      if (content) {
        content.style.opacity = '0';
        content.style.transform = 'translate3d(0, -24px, 0)';
      }
      if (banner) {
        banner.style.opacity = '0';
        banner.style.transform = 'translate3d(0, -32px, 0) scale(0.96)';
      }
      return;
    }

    if (idx === currentStep) {
      screen.style.transform = 'translate3d(0, 0%, 0) scale(1)';
      screen.style.opacity = '1';
      screen.style.pointerEvents = 'auto';
      if (content) {
        content.style.opacity = '1';
        content.style.transform = 'translate3d(0, 0, 0)';
      }
      if (banner) {
        banner.style.opacity = '1';
        banner.style.transform = 'translate3d(0, 0, 0) scale(1)';
      }
      return;
    }

    screen.style.transform = 'translate3d(0, 100%, 0) scale(1)';
    screen.style.opacity = '1';
    screen.style.pointerEvents = 'none';
    if (content) {
      content.style.opacity = '0';
      content.style.transform = 'translate3d(0, 32px, 0)';
    }
    if (banner) {
      banner.style.opacity = '0';
      banner.style.transform = 'translate3d(0, 48px, 0) scale(1.06)';
    }
  };

  const renderScreens = () => {
    screens.forEach(updateScreenState);

    const heroShift = currentStep > 0 ? 1 : 0;
    if (heroLayers.l0) heroLayers.l0.style.transform = `translate3d(0, ${-5 * heroShift}vh, 0)`;
    if (heroLayers.l1) heroLayers.l1.style.transform = `translate3d(0, ${-12 * heroShift}vh, 0)`;
    if (heroLayers.l2) heroLayers.l2.style.transform = `translate3d(0, ${-20 * heroShift}vh, 0)`;
    if (heroLayers.l3) heroLayers.l3.style.transform = `translate3d(0, ${-28 * heroShift}vh, 0)`;

    const activeGroup = currentStep >= 3 && currentStep <= 5 ? 3 : currentStep;

    navButtons.forEach((btn) => {
      btn.classList.toggle('is-active', parseInt(btn.dataset.navGroup || '0', 10) === activeGroup);
    });
    dotButtons.forEach((dot) => {
      dot.classList.toggle('is-active', parseInt(dot.dataset.step || '0', 10) === currentStep);
    });

    // Update label section aktif di Mobile Top Bar
    const mobileLabels = [
      '00 // HERO',
      '01 // ABOUT',
      '02 // SKILL',
      '03 // KARYA 01',
      '03 // KARYA 02',
      '03 // KARYA 03',
      '04 // PRESTASI',
      '05 // PENGALAMAN',
      '06 // PENDIDIKAN',
      '07 // KONTAK',
    ];
    const mobileCurrentLabel = document.getElementById('mobile-current-label');
    if (mobileCurrentLabel && mobileLabels[currentStep]) {
      mobileCurrentLabel.textContent = mobileLabels[currentStep];
    }
  };

  // =========================================================
  // 2B. MOBILE FULL-SCREEN EDITORIAL MENU CONTROLLER
  // =========================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuText = document.getElementById('mobile-menu-text');
  const burgerTop = document.getElementById('burger-top');
  const burgerBot = document.getElementById('burger-bot');
  let isMobileMenuOpen = false;

  const setMobileMenu = (open) => {
    isMobileMenuOpen = open;
    if (!mobileMenu || !mobileMenuToggle) return;
    mobileMenuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (mobileMenuText) mobileMenuText.textContent = open ? 'Tutup' : 'Menu';

    if (open) {
      mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
      mobileMenu.classList.add('opacity-100', 'pointer-events-auto');
      if (burgerTop) burgerTop.style.transform = 'translateY(3px) rotate(45deg)';
      if (burgerBot) burgerBot.style.transform = 'translateY(-3px) rotate(-45deg)';
    } else {
      mobileMenu.classList.add('opacity-0', 'pointer-events-none');
      mobileMenu.classList.remove('opacity-100', 'pointer-events-auto');
      if (burgerTop) burgerTop.style.transform = '';
      if (burgerBot) burgerBot.style.transform = '';
    }
  };

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      if (isPreloaderActive) return;
      setMobileMenu(!isMobileMenuOpen);
    });
  }

  document.querySelectorAll('[data-mobile-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = parseInt(el.dataset.mobileStep || '0', 10);
      setMobileMenu(false);
      clearTimeout(transitionTimer);
      isTransitioning = false;
      goToStep(target);
    });
  });

  const goToStep = (targetStep, isScrollGesture = false) => {
    if (isPreloaderActive || isMobileMenuOpen) return;
    const clamped = Math.min(Math.max(targetStep, 0), screens.length - 1);
    if (clamped === currentStep || isTransitioning) return;

    const direction = clamped > currentStep ? 1 : -1;

    // Di mobile (< 768px), scroll pada Screen 2 (Skill) memindahkan 4 skill satu per satu
    if (isScrollGesture && currentStep === 2 && window.innerWidth < 768) {
      if (direction === 1 && activeSkillIdx < mobileSkills.length - 1) {
        isTransitioning = true;
        setActiveSkill(activeSkillIdx + 1, true);
        playSlashSFX();
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(() => { isTransitioning = false; }, 500);
        return;
      }
      if (direction === -1 && activeSkillIdx > 0) {
        isTransitioning = true;
        setActiveSkill(activeSkillIdx - 1, true);
        playSlashSFX();
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(() => { isTransitioning = false; }, 500);
        return;
      }
    }

    const prevStep = currentStep;
    isTransitioning = true;
    currentStep = clamped;

    // Set posisi awal skill mobile saat masuk ke Screen 2 tanpa flicker
    if (currentStep === 2) {
      setActiveSkill(prevStep > 2 ? mobileSkills.length - 1 : 0, false);
    }

    renderScreens();
    playSlashSFX();

    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
      isTransitioning = false;
    }, LOCK_DURATION);
  };

  // =========================================================
  // 3. INPUT HANDLERS (Wheel, Touch, Keyboard, Nav Clicks)
  // =========================================================
  window.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) < 12 || isTransitioning) return;
      goToStep(currentStep + (e.deltaY > 0 ? 1 : -1), true);
    },
    { passive: true }
  );

  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;

  window.addEventListener('touchstart', (e) => {
    if (isPreloaderActive || isMobileMenuOpen || e.touches.length !== 1) {
      touchActive = false;
      return;
    }
    touchActive = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchcancel', () => {
    touchActive = false;
  }, { passive: true });

  window.addEventListener(
    'touchend',
    (e) => {
      if (!touchActive || isPreloaderActive || isMobileMenuOpen || e.changedTouches.length !== 1) {
        touchActive = false;
        return;
      }
      touchActive = false;
      const diffX = touchStartX - e.changedTouches[0].clientX;
      const diffY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diffY) < 40 || Math.abs(diffY) <= Math.abs(diffX) || isTransitioning) return;
      goToStep(currentStep + (diffY > 0 ? 1 : -1), true);
    },
    { passive: true }
  );

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      goToStep(currentStep + 1, true);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToStep(currentStep - 1, true);
    }
  });

  document.querySelectorAll('[data-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = parseInt(el.dataset.step || '0', 10);
      clearTimeout(transitionTimer);
      isTransitioning = false;
      goToStep(target);
    });
  });

  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (!isTouch) {
    window.addEventListener(
      'pointermove',
      (e) => {
        if (currentStep !== 0) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        if (heroLayers.l1) heroLayers.l1.style.transform = `translate3d(${nx * 5}px, ${ny * 3}px, 0)`;
        if (heroLayers.l2) heroLayers.l2.style.transform = `translate3d(${nx * 10}px, ${ny * 6}px, 0)`;
        if (heroLayers.l3) heroLayers.l3.style.transform = `translate3d(${nx * 18}px, ${ny * 9}px, 0)`;
      },
      { passive: true }
    );
  }

  // =========================================================
  // 4. MOBILE SKILL 1-BY-1 SCROLL DISPLAY
  // =========================================================
  const mobileSkills = [
    {
      num: '01 // UI/UX',
      title: 'Figma UI/UX Design',
      desc: 'Merancang wireframe, layout, dan sistem antarmuka game.',
    },
    {
      num: '02 // PROTOTYPING',
      title: 'Figma Prototyping',
      desc: 'Menyusun alur interaksi dan komponen desain terstruktur.',
    },
    {
      num: '03 // ENGINE',
      title: 'Godot UI Integration',
      desc: 'Mengimplementasikan desain Figma ke dalam Godot Engine.',
    },
    {
      num: '04 // LOGIC',
      title: 'GDScript Programming',
      desc: 'Membangun logika antarmuka dan interaksi game di Godot.',
    },
  ];

  const skillTabs = document.querySelectorAll('.skill-tab[data-skill-idx]');
  const skillMobileCard = document.getElementById('skill-mobile-card');
  const skillMobileNum = document.getElementById('skill-mobile-num');
  const skillMobileTitle = document.getElementById('skill-mobile-title');
  const skillMobileDesc = document.getElementById('skill-mobile-desc');
  let activeSkillIdx = 0;
  let skillAnimTimer = null;

  const updateSkillTabsUI = () => {
    skillTabs.forEach((tab) => {
      const isSelected = parseInt(tab.dataset.skillIdx || '0', 10) === activeSkillIdx;
      tab.classList.toggle('border-amber/50', isSelected);
      tab.classList.toggle('bg-amber/20', isSelected);
      tab.classList.toggle('text-amber', isSelected);
      tab.classList.toggle('border-ivory/15', !isSelected);
      tab.classList.toggle('text-ash', !isSelected);
    });
  };

  const setActiveSkill = (idx, animate = true) => {
    activeSkillIdx = Math.min(Math.max(idx, 0), mobileSkills.length - 1);
    const item = mobileSkills[activeSkillIdx];

    clearTimeout(skillAnimTimer);
    updateSkillTabsUI();

    if (!skillMobileCard) return;

    const applySkillContent = () => {
      if (skillMobileNum) skillMobileNum.textContent = item.num;
      if (skillMobileTitle) skillMobileTitle.textContent = item.title;
      if (skillMobileDesc) skillMobileDesc.textContent = item.desc;
    };

    if (!animate) {
      applySkillContent();
      skillMobileCard.style.opacity = '1';
      skillMobileCard.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    skillMobileCard.style.opacity = '0';
    skillMobileCard.style.transform = 'translate3d(0, 8px, 0)';
    skillAnimTimer = setTimeout(() => {
      applySkillContent();
      requestAnimationFrame(() => {
        skillMobileCard.style.opacity = '1';
        skillMobileCard.style.transform = 'translate3d(0, 0, 0)';
      });
    }, 160);
  };

  skillTabs.forEach((tab) => {
    tab.classList.add('cursor-pointer');
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.skillIdx || '0', 10);
      if (idx === activeSkillIdx || isTransitioning) return;
      setActiveSkill(idx, true);
      playSlashSFX();
    });
  });

  renderScreens();
})();
