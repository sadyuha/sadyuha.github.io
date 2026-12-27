(() => {
  const filterBar = document.getElementById('filterBar');
  const projectsGrid = document.getElementById('projectsGrid');
  const reelsGrid = document.getElementById('reelsGrid');

  const modal = document.getElementById('videoModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalIframe = document.getElementById('modalIframe');
  const modalPosterLaunch = document.getElementById('modalPosterLaunch');
  const modalPosterImg = document.getElementById('modalPosterImg');
  const modalPosterBtnText = document.getElementById('modalPosterBtnText');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalExternalLink = document.getElementById('modalExternalLink');

  const openShowreelCard = document.getElementById('openShowreelCard');
  const showreelBannerBtn = document.getElementById('showreelBannerBtn');
  const sidebarShowreelBtn = document.getElementById('sidebarShowreelBtn');

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const outlineToggleBtn = document.getElementById('outlineToggleBtn');
  const outlinePopover = document.getElementById('outlinePopover');
  const toastEl = document.getElementById('toast');

  let activeCategory = 'all';
  let toastTimer = null;

  // Footer year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2000);
  }

  // Theme switcher (Dark / Light)
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {}
  });

  // Mobile sidebar drawer & outline dropdown
  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarBackdrop.hidden = true;
    sidebarToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function closeOutline() {
    outlinePopover.hidden = true;
    outlineToggleBtn.setAttribute('aria-expanded', 'false');
  }

  sidebarToggleBtn.addEventListener('click', () => {
    closeOutline();
    const isOpen = sidebar.classList.toggle('open');
    sidebarBackdrop.hidden = !isOpen;
    sidebarToggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  sidebarBackdrop.addEventListener('click', closeSidebar);

  outlineToggleBtn.addEventListener('click', () => {
    closeSidebar();
    const willOpen = outlinePopover.hidden;
    outlinePopover.hidden = !willOpen;
    outlineToggleBtn.setAttribute('aria-expanded', String(willOpen));
  });

  outlinePopover.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeOutline);
  });

  document.addEventListener('click', (e) => {
    if (!outlinePopover.hidden && !e.target.closest('.vp-outline-dropdown-wrap')) {
      closeOutline();
    }
  });

  // Render category filters
  function renderFilters() {
    filterBar.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.category === cat.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ss-filter-btn${cat.id === activeCategory ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeCategory));
      btn.innerHTML = `<span>${cat.label}</span><span class="ss-filter-count">${count}</span>`;
      btn.addEventListener('click', () => selectCategory(cat.id));
      filterBar.appendChild(btn);
    });

    // Sync sidebar filter active state
    document.querySelectorAll('.vp-sidebar-filter').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === activeCategory);
    });
  }

  function selectCategory(catId, shouldScroll = false) {
    activeCategory = catId;
    renderFilters();
    renderProjects();
    if (shouldScroll) {
      closeSidebar();
      document.getElementById('works').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('.vp-sidebar-filter').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.filter, true));
  });

  sidebar.querySelectorAll('a.vp-sidebar-link').forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });

  // Render portfolio project cards
  function renderProjects() {
    const items =
      activeCategory === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = '';
    items.forEach((project) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ss-work-card';
      card.setAttribute('aria-label', `Смотреть видео: ${project.title}`);
      card.innerHTML = `
        <div class="ss-work-thumb">
          <img src="${project.thumb}" alt="${project.title}" loading="lazy" />
          <span class="ss-work-play-badge" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          </span>
        </div>
        <div class="ss-work-body">
          <div class="ss-work-meta-top">
            <span class="ss-tag">${project.categoryLabel}</span>
            <span class="ss-work-platform">${project.platform}</span>
          </div>
          <h3 class="ss-work-title">${project.title}</h3>
          <p class="ss-work-desc">${project.description}</p>
        </div>
      `;
      card.addEventListener('click', () => openModal(project));
      projectsGrid.appendChild(card);
    });
  }

  // Render short-form / Reels cards
  function renderShorts() {
    reelsGrid.innerHTML = '';
    SHORT_VIDEOS.forEach((item) => {
      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'ss-info-card ss-short-card';
      link.innerHTML = `
        <div><span class="ss-tag">${item.platform} · 9:16</span></div>
        <h4>${item.title}</h4>
        <p>${item.subtitle}</p>
        <span class="ss-short-foot">Открыть ролик ↗</span>
      `;
      reelsGrid.appendChild(link);
    });
  }

  // Modal controls
  function openModal(item) {
    modalCategory.textContent = item.categoryLabel || item.category || 'Видео';
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.description || '';
    modalExternalLink.href = item.externalUrl;

    if (item.embedUrl) {
      modalIframe.src = item.embedUrl;
      modalIframe.hidden = false;
      modalPosterLaunch.hidden = true;
    } else {
      modalIframe.src = '';
      modalIframe.hidden = true;
      modalPosterLaunch.href = item.externalUrl;
      modalPosterImg.src = item.thumb || 'assets/thumbs/bosfor-2024.jpg';
      modalPosterImg.alt = item.title;
      modalPosterBtnText.textContent = item.platform
        ? `Открыть в ${item.platform} ↗`
        : 'Смотреть видео ↗';
      modalPosterLaunch.hidden = false;
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    modalIframe.src = '';
    modalIframe.hidden = true;
    modalPosterLaunch.hidden = true;
  }

  [openShowreelCard, showreelBannerBtn, sidebarShowreelBtn].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      closeSidebar();
      openModal(SHOWREEL);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(SHOWREEL);
      }
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!modal.hidden) closeModal();
      closeSidebar();
      closeOutline();
    }
  });

  // Copy buttons (phone / email)
  document.querySelectorAll('.ss-copy-link').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Скопировано: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Anchor link copy toast (exact suplaka-faq behavior)
  document.querySelectorAll('a.header-anchor').forEach((anchor) => {
    anchor.addEventListener('click', async () => {
      const url = new URL(anchor.getAttribute('href'), window.location.href).toString();
      try {
        await navigator.clipboard.writeText(url);
        showToast('Ссылка на раздел скопирована');
      } catch {}
    });
  });

  // Active section highlight in Right Outline & Left Sidebar
  const sections = document.querySelectorAll('section.doc-section[id]');
  const outlineLinks = document.querySelectorAll('.vp-outline-link');
  const sidebarSectionLinks = document.querySelectorAll('a.vp-sidebar-link[data-section]');

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            outlineLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === id));
            sidebarSectionLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === id));
          }
        });
      },
      { rootMargin: '-18% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Initial render
  renderFilters();
  renderProjects();
  renderShorts();
})();
