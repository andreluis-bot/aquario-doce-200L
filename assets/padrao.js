/* ============================================================
   PADRÃO UNIFICADO — JS compartilhado dos guias
   Dock flutuante: Calculadoras sempre à mão + Topo + Hub
   ============================================================ */
(function () {
  function goCalc() {
    // Cada guia tem seu modal de calculadoras — tenta na ordem
    var fns = ['abrirCalc', 'abrirCalc72', 'abrirCalcReef'];
    for (var i = 0; i < fns.length; i++) {
      if (typeof window[fns[i]] === 'function') {
        try { window[fns[i]](); return; } catch (e) {}
      }
    }
    // Fallback: navega até a seção de calculadoras
    var el = document.getElementById('calculadoras');
    if (typeof window.show === 'function' && el) {
      var btn = document.querySelector(
        '.nav .nav-btn[onclick*="calculadoras"]'
      );
      try { window.show('calculadoras', btn); } catch (e) {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function build() {
    if (document.querySelector('.pd-dock')) return;
    // Remove dock antigo (reef) para não duplicar
    var old = document.querySelector('.floating-buttons');
    if (old) old.remove();

    // Botão de calculadora só aparece em páginas que têm calculadora
    var hasCalc = ['abrirCalc', 'abrirCalc72', 'abrirCalcReef'].some(function (f) {
      return typeof window[f] === 'function';
    }) || !!document.getElementById('calculadoras');

    var dock = document.createElement('div');
    dock.className = 'pd-dock';
    var html =
      '<a class="pd-dock-btn" href="/index.html" title="Hub dos aquários">' +
      '🏠<span class="pd-label">Hub</span></a>' +
      '<a class="pd-dock-btn" href="/linha-do-tempo.html" title="Linha do tempo · 10 anos">' +
      '⏳<span class="pd-label">10 anos</span></a>' +
      '<a class="pd-dock-btn" href="/licoes-aprendidas.html" title="Lições aprendidas">' +
      '📋<span class="pd-label">Lições</span></a>' +
      '<button class="pd-dock-btn" id="pdTopo" title="Voltar ao topo">' +
      '⬆<span class="pd-label">Topo</span></button>';
    if (hasCalc) {
      html +=
        '<button class="pd-dock-btn pd-calc" id="pdCalc" title="Calculadoras">' +
        '🧮<span class="pd-label">Calculadoras</span></button>';
    }
    dock.innerHTML = html;
    document.body.appendChild(dock);
    document.getElementById('pdTopo').onclick = function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    if (hasCalc) {
      document.getElementById('pdCalc').onclick = goCalc;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else { build(); }
})();
