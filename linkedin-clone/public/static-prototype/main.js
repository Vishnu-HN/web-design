// main.js — shared by all static pages
document.addEventListener('DOMContentLoaded', () => {
  // ---- Mobile menu toggle ----
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  }

  // ---- Like button behavior ----
  function attachLikeHandlers(root = document) {
    root.querySelectorAll('.like-btn').forEach(btn =>{
      btn.addEventListener('click', () => {
        const countSpan = btn.querySelector('.like-count');
        let count = parseInt(countSpan.textContent, 10) || 0;
        const pressed = btn.getAttribute('aria-pressed') === 'true';
        if (pressed) {
          count = Math.max(0, count - 1);
          btn.classList.remove('liked');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          count = count + 1;
          btn.classList.add('liked');
          btn.setAttribute('aria-pressed', 'true');
        }
        countSpan.textContent = count;
      });
    });
  }
  attachLikeHandlers();

  // ---- Create post (basic client-side append) ----
  const createForm = document.getElementById('create-post-form');
  const postsContainer = document.getElementById('posts-container');
  if (createForm && postsContainer) {
    createForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ta = document.getElementById('post-text');
      const text = (ta.value || '').trim();
      if (!text) {
        alert('Please enter text to post.');
        return;
      }
      const id = Date.now();
      const article = document.createElement('article');
      article.className = 'card post';
      article.dataset.id = id;
      article.innerHTML = `
        <div class="post-header">
          <div class="avatar">Y</div>
          <div class="meta"><strong>You</strong><div class="muted">Just now</div></div>
        </div>
        <p class="post-body">${escapeHtml(text)}</p>
        <div class="post-actions">
          <button class="like-btn" aria-pressed="false"><span class="like-count">0</span> Like</button>
          <button class="comment-btn">Comment</button>
          <button class="share-btn">Share</button>
        </div>
      `;
      // prepend new post
      postsContainer.prepend(article);
      attachLikeHandlers(article); // attach handlers to new post
      ta.value = '';
    });
  }

  // ---- Auth form validation (simple) ----
  const authForm = document.getElementById('auth-form');
  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = authForm.querySelector('input[name="email"]').value.trim();
      const pass = authForm.querySelector('input[name="password"]').value;
      if (!email.includes('@')) {
        alert('Enter a valid email.');
        return;
      }
      if (pass.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
      }
      // Demo: no backend — show success and clear
      alert('Login successful (demo): ' + email);
      authForm.reset();
    });
  }

  // small helper
  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }
});
