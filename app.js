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

  const openShowreelBtn = document.getElementById('openShowreelBtn');
  const showreelCardBtn = document.getElementById('showreelCardBtn');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const toastEl = document.getElementById('toast');

  let activeCategory = 'all';
  let toastTimer = null;

  // Footer year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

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
      btn.className = `filter-btn${cat.id === activeCategory ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeCategory));
      btn.innerHTML = `<span>${cat.label}</span><span class="filter-count">${count}</span>`;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderFilters();
        renderProjects();
      });
      filterBar.appendChild(btn);
    });
  }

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
      card.className = 'project-card';
      card.setAttribute('aria-label', `Смотреть видео: ${project.title}`);
      card.innerHTML = `
        <div class="card-thumb">
          <img src="${project.thumb}" alt="${project.title}" loading="lazy" />
          <div class="card-thumb-overlay">
            <div class="card-play-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
            </div>
          </div>
          <span class="card-badge">${project.categoryLabel}</span>
          <span class="card-platform">${project.platform}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${project.title}</h3>
          <p class="card-desc">${project.description}</p>
          <div class="card-meta-row">
            <span>${project.software}</span>
            <span class="watch-label">Смотреть ▸</span>
          </div>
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
      link.className = 'reel-card';
      link.innerHTML = `
        <div class="reel-top">
          <span class="reel-tag">${item.platform}</span>
          <span>9:16</span>
        </div>
        <div>
          <h4 class="reel-title">${item.title}</h4>
          <p class="reel-sub">${item.subtitle}</p>
        </div>
        <div class="reel-foot">
          <span>Открыть ролик</span>
          <span>↗</span>
        </div>
      `;
      reelsGrid.appendChild(link);
    });
  }

  // Modal controls
  function openModal(item) {
    modalCategory.textContent = item.categoryLabel || item.category || 'ВИДЕО';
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

  openShowreelBtn.addEventListener('click', () => openModal(SHOWREEL));
  showreelCardBtn.addEventListener('click', () => openModal(SHOWREEL));
  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  // Mobile menu
  burgerBtn.addEventListener('click', () => {
    const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  // Copy buttons
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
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

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Initial render
  renderFilters();
  renderProjects();
  renderShorts();
})();
