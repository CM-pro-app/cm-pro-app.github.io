(() => {
  const url = new URL(location.href);
  if (url.origin !== 'https://cm-pro-app.github.io' || url.pathname !== '/') return;
  const hash = new URLSearchParams(url.hash.slice(1));
  const query = url.searchParams;
  const single = (params, name) => params.getAll(name).length === 1 && !!params.get(name);
  const knownType = params => single(params, 'type') && ['recovery', 'invite'].includes(params.get('type'));
  const fragmentOK = (knownType(hash) && single(hash,'access_token') && single(hash,'refresh_token')) ||
    (single(hash,'error') && single(hash,'error_code'));
  const queryOK = knownType(query) && single(query,'token_hash');
  const target = new URL('/cm-pro-pwa/', url.origin);
  if (fragmentOK) target.hash = url.hash;
  else if (queryOK) for (const key of ['type','token_hash']) target.searchParams.set(key, query.get(key));
  history.replaceState(null, '', '/');
  location.replace(target.href);
})();
