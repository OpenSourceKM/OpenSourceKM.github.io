document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-prompt');
  const prompt = document.getElementById('agent-prompt');
  if (copyBtn && prompt) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(prompt.textContent.trim());
        copyBtn.textContent = '已复制';
        setTimeout(() => { copyBtn.textContent = '复制'; }, 1800);
      } catch {
        copyBtn.textContent = '请手动选择复制';
      }
    });
  }

  const links = Array.from(document.querySelectorAll('.topbar nav a'));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach((s) => observer.observe(s));
  }
});
