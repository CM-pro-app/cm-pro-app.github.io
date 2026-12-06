(() => {
  const box = document.getElementById('source');
  const status = document.getElementById('status');
  document.getElementById('go').addEventListener('click', () => {
    const raw = box.value.trim();
    let from;
    try { from = new URL(raw, 'https://cm-pro-app.github.io/'); }
    catch { status.textContent = 'Adresse illisible. Copiez celle de la barre d’adresse Safari.'; return; }
    if (!raw || from.origin !== 'https://cm-pro-app.github.io' || from.username || from.password) {
      status.textContent = 'Ouvrez d’abord le lien du mail et copiez l’adresse affichée sur la page 404 Github.';
      return;
    }
    const hash = new URLSearchParams(from.hash.slice(1));
    const one = (params, k) => params.getAll(k).length === 1 && !!params.get(k);
    const type = params => one(params,'type') && ['recovery','invite'].includes(params.get('type'));
    const target = new URL('https://cm-pro-app.github.io/cm-pro-pwa/');
    if (type(hash) && one(hash,'access_token') && one(hash,'refresh_token')) target.hash = from.hash;
    else if (type(from.searchParams) && one(from.searchParams,'token_hash')) {
      for (const k of ['type','token_hash']) target.searchParams.set(k,from.searchParams.get(k));
    } else {
      status.textContent = 'Il manque le jeton de récupération, ou le lien est déjà expiré. Demandez un seul nouveau mail depuis CM Pro.';
      return;
    }
    box.value = '';
    location.replace(target.href);
  });
})();
