(function () {
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-header-nav]');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // Live documentation filter on index.html
  const searchInput = document.getElementById('DocsSearchInput');
  const sections = Array.from(document.querySelectorAll('.doc-section'));
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  const emptyState = document.getElementById('DocsSearchEmpty');
  const resetBtn = document.getElementById('DocsSearchReset');

  if (searchInput && sections.length) {
    const applyFilter = () => {
      const q = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      sections.forEach((sec) => {
        const hay = sec.textContent.toLowerCase();
        const match = !q || hay.includes(q);
        sec.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    };

    searchInput.addEventListener('input', applyFilter);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        applyFilter();
        searchInput.focus();
      });
    }
  }

  // Active TOC indicator on scroll
  if (sections.length && tocLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const activeId = visible[0].target.id;
        tocLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
        });
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Show confirmation banner after FormSubmit _next redirect on support.html
  const submittedBanner = document.getElementById('SupportSubmittedBanner');
  if (submittedBanner) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('submitted') === 'true') {
      submittedBanner.hidden = false;
    }
  }
})();
