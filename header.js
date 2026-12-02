(async function(){
  const mount = document.getElementById('shared-header');
  if (!mount) return;
  try {
    const response = await fetch(new URL('../index.html', document.baseURI));
    if (!response.ok) throw new Error('Shared header could not be loaded');
    const documentText = await response.text();
    const parsed = new DOMParser().parseFromString(documentText, 'text/html');
    const sharedHeader = parsed.querySelector('#site-header');
    if (!sharedHeader) throw new Error('Shared header element is missing');
    mount.replaceWith(sharedHeader.cloneNode(true));
  } catch (error) {
    mount.innerHTML = '<header class="site-header"><div class="header-inner"><a class="brand" href="../index.html">Volkswagen GPS Guide</a><nav class="nav-actions"><a class="nav-btn" href="#">Login</a><a class="nav-btn secondary" href="#">Support</a></nav></div></header>';
  }
})();
