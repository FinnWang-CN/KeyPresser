(() => {
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Theme switching (Apple HIG Light / Dark) with persistence & system fallback
  const THEME_KEY = 'kp-theme';
  const themeBtn = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const mqlDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  const getSavedTheme = () => {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === 'dark' || v === 'light' ? v : null;
    } catch {
      return null;
    }
  };

  const applyTheme = (theme, persist = false) => {
    const mode = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = mode;
    if (themeMeta) {
      themeMeta.setAttribute('content', mode === 'dark' ? '#000000' : '#ffffff');
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(mode === 'dark'));
      const label = mode === 'dark'
        ? (isEnglish ? 'Switch to light mode' : '切换为浅色模式')
        : (isEnglish ? 'Switch to dark mode' : '切换为深色模式');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch {
        // ignore storage restrictions
      }
    }
  };

  const initialTheme = getSavedTheme()
    || (document.documentElement.dataset.theme === 'dark' || document.documentElement.dataset.theme === 'light'
      ? document.documentElement.dataset.theme
      : (mqlDark && mqlDark.matches ? 'dark' : 'light'));
  applyTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }
  if (mqlDark && mqlDark.addEventListener) {
    mqlDark.addEventListener('change', (e) => {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }


  // 1b. OS-aware Download Dock + UI showcase switcher + one-click copy buttons
  const osTabs = Array.from(document.querySelectorAll('[data-os-tab]'));
  const osPanels = Array.from(document.querySelectorAll('[data-os-panel]'));
  let syncModulesOs = null;

  const activateOs = (os) => {
    const target = os === 'mac' ? 'mac' : 'win';
    document.documentElement.dataset.os = target;
    document.documentElement.classList.add('os-ready');
    osTabs.forEach((btn) => {
      const active = btn.dataset.osTab === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    osPanels.forEach((panel) => {
      const active = panel.dataset.osPanel === target;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    document.querySelectorAll('[data-text-win][data-text-mac]').forEach((el) => {
      el.textContent = target === 'mac' ? el.dataset.textMac : el.dataset.textWin;
    });
    document.querySelectorAll('[data-href-win][data-href-mac]').forEach((el) => {
      el.setAttribute('href', target === 'mac' ? el.dataset.hrefMac : el.dataset.hrefWin);
    });
    const nextImg = document.getElementById('nextPreviewImg');
    const nextCap = document.getElementById('next-preview-caption');
    if (nextImg) {
      const nextSrc = target === 'mac' ? nextImg.dataset.srcMac : nextImg.dataset.srcWin;
      const nextAlt = target === 'mac' ? nextImg.dataset.altMac : nextImg.dataset.altWin;
      if (nextSrc && nextImg.getAttribute('src') !== nextSrc) nextImg.src = nextSrc;
      if (nextAlt) nextImg.alt = nextAlt;
    }
    if (nextCap) {
      const cap = target === 'mac' ? nextCap.dataset.captionMac : nextCap.dataset.captionWin;
      if (cap) nextCap.textContent = cap;
    }
    if (typeof syncModulesOs === 'function') {
      syncModulesOs(target);
    }
  };
  const detectOs = () => {
    if (location.hash === '#download-mac') return 'mac';
    if (location.hash === '#download-win') return 'win';
    if (document.documentElement.dataset.os === 'mac' || document.documentElement.dataset.os === 'win') {
      return document.documentElement.dataset.os;
    }
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    const ua = navigator.userAgent || '';
    return /mac/i.test(platform) || /macintosh|mac os x/i.test(ua) ? 'mac' : 'win';
  };
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy') || '';
      if (!text) return;
      const orig = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = orig;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.classList.add('copied');
        btn.textContent = isEnglish ? 'Copied' : '已复制';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = orig;
        }, 1800);
      } catch {
        // ignore clipboard failure
      }
    });
  });

  // 2. Mobile drawer toggle
  const menuBtn = document.getElementById('nav-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Lightbox modal for all [data-zoom] images
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-zoom]').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  // 4. Interactive #modules preview swap with eager preloading + decode cache
  const modulesSection = document.getElementById('modules');
  const previewImg = document.getElementById('modulesPreviewImg');
  const previewCaption = document.getElementById('modules-preview-caption');
  const modulesGrid = modulesSection ? modulesSection.querySelector('.modules-grid') : null;

  if (modulesSection && previewImg && modulesGrid) {
    const cards = Array.from(modulesGrid.querySelectorAll('.module-card[data-preview]'));
    if (cards.length) {
      const getCurrentOs = () => (document.documentElement.dataset.os === 'mac' ? 'mac' : 'win');
      const getDefaultPreview = (os = getCurrentOs()) => ({
        src: (os === 'mac' ? previewImg.dataset.srcMac : previewImg.dataset.srcWin) || previewImg.getAttribute('src'),
        alt: (os === 'mac' ? previewImg.dataset.altMac : previewImg.dataset.altWin) || previewImg.getAttribute('alt') || '',
        caption: (os === 'mac' ? previewImg.dataset.captionMac : previewImg.dataset.captionWin) || (previewCaption ? previewCaption.textContent : ''),
      });
      const getCardPreview = (card, os = getCurrentOs()) => {
        const src = (os === 'mac' ? card.dataset.previewMac : card.dataset.previewWin) || card.getAttribute('data-preview');
        const alt = (os === 'mac' ? card.dataset.previewAltMac : card.dataset.previewAltWin) || card.getAttribute('data-preview-alt') || '';
        const cap = card.getAttribute('data-preview-caption')
          || (alt ? (isEnglish ? `Click to enlarge · ${alt}` : `点击放大 · ${alt}`) : getDefaultPreview(os).caption);
        return { src, alt, caption: cap };
      };

      const imageCache = Object.create(null);
      let revertTimer = null;
      let activeCard = null;
      let reqId = 0;

      const ensureCached = (src) => {
        if (!src) return null;
        if (imageCache[src]) return imageCache[src];
        const img = new Image();
        img.decoding = 'async';
        const entry = { img, ready: false, callbacks: [] };
        const markReady = () => {
          if (entry.ready) return;
          entry.ready = true;
          const cbs = entry.callbacks.splice(0);
          cbs.forEach((fn) => fn());
        };
        img.addEventListener('load', () => {
          if (typeof img.decode === 'function') {
            img.decode().then(markReady, markReady);
          } else {
            markReady();
          }
        }, { once: true });
        img.addEventListener('error', markReady, { once: true });
        img.src = src;
        if (img.complete && img.naturalWidth > 0) {
          markReady();
        }
        imageCache[src] = entry;
        return entry;
      };

      const preloadForOs = (os) => {
        ensureCached(getDefaultPreview(os).src);
        cards.forEach((card) => ensureCached(getCardPreview(card, os).src));
      };

      const setPreview = (nextSrc, nextAlt, nextCaption, card) => {
        clearTimeout(revertTimer);
        cards.forEach((c) => c.classList.toggle('is-previewing', c === card));
        activeCard = card || null;

        if (previewCaption) {
          previewCaption.textContent = nextCaption || getDefaultPreview().caption;
        }
        if (previewImg.getAttribute('src') === nextSrc) {
          if (nextAlt) previewImg.alt = nextAlt;
          return;
        }
        const myReq = ++reqId;
        const entry = ensureCached(nextSrc);
        if (entry && (entry.ready || (entry.img.complete && entry.img.naturalWidth > 0))) {
          entry.ready = true;
          previewImg.src = nextSrc;
          previewImg.alt = nextAlt;
          return;
        }
        if (entry) {
          entry.callbacks.push(() => {
            if (myReq !== reqId) return;
            previewImg.src = nextSrc;
            previewImg.alt = nextAlt;
          });
        } else {
          previewImg.src = nextSrc;
          previewImg.alt = nextAlt;
        }
      };

      const showCardPreview = (card) => {
        const p = getCardPreview(card);
        setPreview(p.src, p.alt, p.caption, card);
      };

      const scheduleRevert = (delayMs) => {
        clearTimeout(revertTimer);
        revertTimer = setTimeout(() => {
          const d = getDefaultPreview();
          setPreview(d.src, d.alt, d.caption, null);
        }, delayMs);
      };

      syncModulesOs = (os) => {
        preloadForOs(os);
        if (activeCard) {
          const p = getCardPreview(activeCard, os);
          setPreview(p.src, p.alt, p.caption, activeCard);
        } else {
          const d = getDefaultPreview(os);
          setPreview(d.src, d.alt, d.caption, null);
        }
      };

      cards.forEach((card) => {
        card.addEventListener('mouseenter', () => showCardPreview(card));
        card.addEventListener('mouseleave', () => scheduleRevert(110));
        card.addEventListener('focusin', () => showCardPreview(card));
        card.addEventListener('focusout', (e) => {
          if (!modulesGrid.contains(e.relatedTarget)) {
            scheduleRevert(80);
          }
        });
        card.addEventListener('click', () => {
          if (activeCard !== card) {
            showCardPreview(card);
          }
        });
      });

      modulesGrid.addEventListener('mouseleave', () => scheduleRevert(50));
    }
  }

  // Initialize OS switcher after #modules preview controller is wired so macOS visitors see macOS UI immediately.
  if (osTabs.length) {
    activateOs(detectOs());
    osTabs.forEach((btn) => {
      btn.addEventListener('click', () => activateOs(btn.dataset.osTab));
    });
    window.addEventListener('hashchange', () => {
      if (location.hash === '#download-mac') activateOs('mac');
      if (location.hash === '#download-win') activateOs('win');
    });
  }

  // 5. Stats count-up animation (keeps 10,000+ and 24/7 intact; animates 4.8 & 99%)
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    statNumbers.forEach((stat) => {
      const originalText = stat.textContent.trim();
      if (originalText.includes('+') || originalText.includes('/')) {
        return;
      }
      const isFloat = originalText.includes('.');
      const target = isFloat ? parseFloat(originalText) : parseInt(originalText.replace('%', ''), 10);
      const suffix = originalText.includes('%') ? '%' : '';
      if (Number.isNaN(target)) return;

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          let current = 0;
          const step = target / 40;
          const tick = () => {
            current += step;
            if (current >= target) {
              stat.textContent = isFloat ? target.toFixed(1) : `${target}${suffix}`;
              return;
            }
            stat.textContent = isFloat ? current.toFixed(1) : `${Math.floor(current)}${suffix}`;
            requestAnimationFrame(tick);
          };
          tick();
        });
      }, { threshold: 0.4 });
      io.observe(stat.parentElement || stat);
    });
  }

  // 6. Subtle scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // 7. Alipay Redpacket widget (ZH only)
  const rpAside = document.getElementById('rpAside');
  const rpClose = document.getElementById('rpClose');
  const rpOpenModal = document.getElementById('rpOpenModal');
  const rpFab = document.getElementById('rpFab');
  const rpModal = document.getElementById('rpModal');
  const rpModalClose = document.getElementById('rpModalClose');

  if (rpAside && rpFab && rpModal) {
    const RP_KEY = 'kp_site_rp_collapsed';
    try {
      if (sessionStorage.getItem(RP_KEY) === '1') {
        rpAside.classList.add('collapsed');
      }
    } catch {
      // ignore
    }

    const openRpModal = () => rpModal.classList.add('open');
    const closeRpModal = () => rpModal.classList.remove('open');

    if (rpClose) {
      rpClose.addEventListener('click', () => {
        rpAside.classList.add('collapsed');
        try { sessionStorage.setItem(RP_KEY, '1'); } catch { /* ignore */ }
      });
    }
    if (rpOpenModal) rpOpenModal.addEventListener('click', openRpModal);
    rpFab.addEventListener('click', () => {
      if (window.innerWidth <= 1620) {
        openRpModal();
      } else {
        rpAside.classList.remove('collapsed');
        try { sessionStorage.removeItem(RP_KEY); } catch { /* ignore */ }
      }
    });
    if (rpModalClose) rpModalClose.addEventListener('click', closeRpModal);
    rpModal.addEventListener('click', (e) => {
      if (e.target === rpModal) closeRpModal();
    });
  }

  // Single Escape handler for both modals
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeLightbox();
    if (rpModal && rpModal.classList.contains('open')) {
      rpModal.classList.remove('open');
    }
  });
})();
