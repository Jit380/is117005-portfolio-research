// Mark the current page for visitors using the shared navigation.
for (const link of document.querySelectorAll('header a')) {
  const target = new URL(link.href);
  const here = location.pathname.replace(/\/$/, '/index.html');
  if (target.pathname === here && !target.hash) link.setAttribute('aria-current', 'page');
}
