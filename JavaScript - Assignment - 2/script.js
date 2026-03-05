
// ===============================
// Dynamic FAQ Accordion — Vanilla JS
// ===============================
(function () {
  'use strict';

  // ---- FAQ Data (can be replaced/fetched) ----
  const faqs = [
    {
      question: 'How do I reset my password?',
      answer: "Click the 'Forgot Password' link on the login page, then follow the emailed instructions to create a new password.",
      tags: ['account', 'security', 'login']
    },
    {
      question: 'Where can I view my invoices?',
      answer: 'Go to Billing → Invoices in your dashboard. You can download PDF copies for any billing cycle.',
      tags: ['billing', 'pdf', 'payments']
    },
    {
      question: 'Can I change or cancel my plan later?',
      answer: 'Yes. Navigate to Billing → Plans. Upgrades are applied immediately; downgrades take effect on the next cycle.',
      tags: ['plans', 'subscription', 'billing']
    },
    {
      question: 'Do you offer two-factor authentication (2FA)?',
      answer: 'Absolutely. Enable 2FA under Settings → Security to protect your account with an authenticator app.',
      tags: ['security', '2fa', 'account']
    },
    {
      question: 'How do I contact support?',
      answer: 'Use the in-app Help widget or email support@example.com. Our team responds within one business day.',
      tags: ['support', 'contact', 'help']
    },
  ];

  // ---- DOM Refs ----
  const faqSection = document.getElementById('faq');
  const searchInput = document.getElementById('faq-search');
  const expandAllBtn = document.getElementById('expand-all');
  const collapseAllBtn = document.getElementById('collapse-all');
  const themeToggle = document.getElementById('theme-toggle');

  // State
  let renderedFaqs = [...faqs];
  let openIndex = null; // tracks the open item in single-open mode

  // ---- Theme ----
  function initializeTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  }

  // ---- Render ----
  function createItemHTML(idx, item) {
    const id = `faq-${idx}`;
    const answerId = `faq-answer-${idx}`;

    return `
      <article class="faq-item" data-index="${idx}">
        <button class="faq-question" aria-expanded="false" aria-controls="${answerId}" id="${id}">
          <span class="q-text"><span class="q-badge">Q</span> ${item.question}</span>
          <span class="toggle-icon" aria-hidden="true">▼</span>
        </button>
        <div class="faq-answer" id="${answerId}" role="region" aria-labelledby="${id}">
          <div class="faq-answer-inner">
            <p>${item.answer}</p>
          </div>
        </div>
      </article>
    `;
  }

  function renderFAQs(list) {
    faqSection.innerHTML = list.map((item, i) => createItemHTML(i, item)).join('');

    // add listeners for each button
    [...faqSection.querySelectorAll('.faq-question')].forEach((btn) => {
      btn.addEventListener('click', onToggleClick);
      btn.addEventListener('keydown', onKeydown);
    });

    // reset state after re-render
    openIndex = null;
  }

  // ---- Behavior ----
  function closeAllFAQs() {
    const items = faqSection.querySelectorAll('.faq-item');
    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const panel = item.querySelector('.faq-answer');
      btn.setAttribute('aria-expanded', 'false');
      panel.style.maxHeight = 0;
    });
  }

  function openFAQByEl(itemEl) {
    const btn = itemEl.querySelector('.faq-question');
    const panel = itemEl.querySelector('.faq-answer');

    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  function toggleFAQ(itemEl) {
    const isExpanded = itemEl.querySelector('.faq-question').getAttribute('aria-expanded') === 'true';
    const singleOpen = faqSection.dataset.behavior === 'single-open';

    if (singleOpen) {
      closeAllFAQs();
      if (!isExpanded) openFAQByEl(itemEl);
    } else {
      if (isExpanded) {
        itemEl.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        itemEl.querySelector('.faq-answer').style.maxHeight = 0;
      } else {
        openFAQByEl(itemEl);
      }
    }
  }

  function onToggleClick(e) {
    const itemEl = e.currentTarget.closest('.faq-item');
    toggleFAQ(itemEl);
  }

  // Optional keyboard navigation with ArrowUp/ArrowDown
  function onKeydown(e) {
    const buttons = [...faqSection.querySelectorAll('.faq-question')];
    const currentIndex = buttons.indexOf(e.currentTarget);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      buttons[(currentIndex + 1) % buttons.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      buttons[(currentIndex - 1 + buttons.length) % buttons.length].focus();
    }
  }

  // ---- Search ----
  function filterFAQs(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [...faqs];
    return faqs.filter(item =>
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      (item.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }

  // ---- Expand / Collapse All ----
  function expandAll() {
    // temporarily allow multi-open
    const prev = faqSection.dataset.behavior;
    faqSection.dataset.behavior = 'multi-open';

    faqSection.querySelectorAll('.faq-item').forEach(openFAQByEl);

    // restore behavior after expanding
    faqSection.dataset.behavior = prev;
  }

  function collapseAll() { closeAllFAQs(); }

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    renderFAQs(renderedFaqs);

    // Search binding
    searchInput.addEventListener('input', (e) => {
      renderedFaqs = filterFAQs(e.target.value);
      renderFAQs(renderedFaqs);
    });

    // Expand/Collapse all
    expandAllBtn.addEventListener('click', expandAll);
    collapseAllBtn.addEventListener('click', collapseAll);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Recompute maxHeight on resize so transitions remain smooth
    window.addEventListener('resize', () => {
      faqSection.querySelectorAll('.faq-item').forEach((item) => {
        const btn = item.querySelector('.faq-question');
        const panel = item.querySelector('.faq-answer');
        if (btn.getAttribute('aria-expanded') === 'true') {
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  });
})();
