/* Lien entre le devis et ParquetPro.
   Installation : parquetpro.html et ce fichier à côté de index.html, puis juste avant </body> :
     <script src="parquetpro-lien.js"></script>
   Pour ajouter les lignes toutes seules au devis, la page définit :
     window.recevoirMetre = metre => { metre.lignes.forEach(l => ...); return true; }
   Une ligne : { lot, nature:'fourniture'|'pose', designation, quantite, unite, detail }
   Sans cette fonction (ou si elle échoue), les lignes s'affichent avec un bouton Copier. */
(() => {
  const CLE = 'parquetpro.devis', PAGE = 'parquetpro.html';
  const el = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
  const BTN = 'min-height:44px;padding:0 16px;border:0;border-radius:8px;font:600 16px system-ui,sans-serif;cursor:pointer;';
  const oublier = () => { try { localStorage.removeItem(CLE); } catch {} };
  const valide = m => m && m.type === 'parquetpro-devis' && m.version === 1 && Array.isArray(m.lignes) && m.lignes.length > 0;
  let voile = null, cadre = null;

  function fermer() { voile?.remove(); voile = cadre = null; }
  function ouvrir() {
    if (voile) return;
    voile = el('div', 'position:fixed;inset:0;z-index:99999;background:#123c44;display:flex;flex-direction:column');
    const x = el('button', BTN + 'align-self:flex-end;margin:6px;background:#fff;color:#13282d', 'Revenir au devis');
    x.type = 'button'; x.onclick = fermer;
    cadre = el('iframe', 'flex:1;width:100%;border:0;background:#fff'); cadre.src = PAGE; cadre.title = 'Métré parquet et peinture';
    cadre.allow = 'clipboard-write';
    voile.append(x, cadre); document.body.append(voile);
  }

  function afficher(m) {
    const d = el('dialog', 'border:0;border-radius:12px;padding:20px;width:min(680px,94vw);max-height:86vh;overflow:auto;background:#fff;color:#13282d;font:16px/1.4 system-ui,sans-serif');
    d.append(el('h2', 'margin:0 0 10px;font-size:20px', 'Métré reçu : ' + (m.chantier || 'sans nom')));
    for (const l of m.lignes) {
      const r = el('div', 'display:flex;justify-content:space-between;gap:14px;padding:8px 0;border-bottom:1px solid #c3d1d1');
      r.append(el('span', '', l.designation + (l.detail ? ' (' + l.detail + ')' : '')), el('b', 'white-space:nowrap', Number(l.quantite).toLocaleString('fr-FR') + ' ' + l.unite)); d.append(r);
    }
    const bas = el('div', 'display:flex;gap:10px;margin-top:16px;flex-wrap:wrap');
    const c = el('button', BTN + 'background:#c8401b;color:#fff', 'Copier les lignes'), f = el('button', BTN + 'background:#dfe8e8;color:#13282d', 'Fermer');
    c.type = f.type = 'button';
    c.onclick = async () => { try { await navigator.clipboard.writeText(m.lignes.map(l => [l.designation, String(l.quantite).replace('.', ','), l.unite].join('\t')).join('\n')); c.textContent = 'Copié'; } catch { c.textContent = 'Copie refusée'; } };
    f.onclick = () => d.close(); d.onclose = () => d.remove();
    bas.append(c, f); d.append(bas); document.body.append(d); d.showModal();
  }

  function recevoir(m) {
    if (!valide(m)) return;
    oublier(); fermer();
    let ok = false;
    try { ok = typeof window.recevoirMetre === 'function' && window.recevoirMetre(m) !== false; } catch (e) { console.error('recevoirMetre', e); }
    if (!ok) afficher(m);
  }

  addEventListener('message', e => { if (e.origin === location.origin && cadre && e.source === cadre.contentWindow) recevoir(e.data); });
  window.ouvrirMetre = ouvrir;

  function demarrer() {
    if (!document.querySelector('[data-metre]')) {
      const b = el('button', BTN + 'position:fixed;left:14px;bottom:14px;z-index:9999;background:#123c44;color:#fff;box-shadow:0 2px 10px #0005', 'Métré');
      b.type = 'button'; b.dataset.metre = ''; document.body.append(b);
    }
    document.addEventListener('click', e => { if (e.target.closest?.('[data-metre]')) ouvrir(); });
    /* métré envoyé pendant que le devis était fermé */
    try { const m = JSON.parse(localStorage.getItem(CLE)); if (valide(m)) recevoir(m); } catch {}
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', demarrer) : demarrer();
})();
