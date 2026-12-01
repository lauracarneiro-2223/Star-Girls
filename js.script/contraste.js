(() => {
 const button = document.querySelector('.contrast-toggle');
 let enabled = false;
 try { enabled = localStorage.getItem('pri-alto-contraste') === 'true'; } catch (_) {}
 function apply() {
   document.documentElement.classList.toggle('alto-contraste', enabled);
   button.setAttribute('aria-pressed', String(enabled));
 }
 apply();
 button.addEventListener('click', () => {
   enabled = !enabled;
   apply();
   try { localStorage.setItem('pri-alto-contraste', String(enabled)); } catch (_) {}
 });
})();
