/* Shared header loader: reads the editable template from index.html.
   Keep the master navigation markup inside #shared-site-header in index.html. */
(async function () {
  const target = document.getElementById('site-header');
  if (!target) return;
  try {
    const response = await fetch('/index.html', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Could not load index.html');
    const markup = await response.text();
    const doc = new DOMParser().parseFromString(markup, 'text/html');
    const template = doc.getElementById('shared-site-header');
    if (!template) throw new Error('Shared header template not found in index.html');
    target.replaceChildren(template.content.cloneNode(true));
  } catch (error) {
    console.error('Shared header could not be loaded:', error);
    target.innerHTML = '<header class="site-header"><div class="header-inner"><a class="brand" href="/">Volkswagen GPS Guide</a><nav><a class="nav-button" href="#">Update Now</a><a class="nav-button" href="#">Login Now</a><a class="nav-button" href="#">Get Support</a></nav></div></header>';
  }
})();