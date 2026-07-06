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

  // ---- Menu drawer (hambúrguer) ----
  function buildDrawer() {
    var nav = document.querySelector('nav.nav');
    if (!nav || document.querySelector('.pd-burger')) return;

    // cabeçalho fixo dentro do drawer
    var head = document.createElement('div');
    head.className = 'pd-nav-head';
    head.innerHTML = '<b>Navegação</b><button class="pd-nav-close" aria-label="Fechar menu">✕</button>';
    nav.insertBefore(head, nav.firstChild);

    // botão hambúrguer
    var burger = document.createElement('button');
    burger.className = 'pd-burger';
    burger.setAttribute('aria-label', 'Abrir menu de navegação');
    burger.innerHTML = '<span class="pd-burger-ico">☰</span><span class="pd-burger-txt">Menu</span>';
    document.body.appendChild(burger);

    // fundo escurecido
    var back = document.createElement('div');
    back.className = 'pd-nav-backdrop';
    document.body.appendChild(back);

    function openNav() { document.body.classList.add('pd-nav-open'); }
    function closeNav() { document.body.classList.remove('pd-nav-open'); }
    burger.addEventListener('click', openNav);
    back.addEventListener('click', closeNav);
    head.querySelector('.pd-nav-close').addEventListener('click', closeNav);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    // escolher uma seção fecha o menu
    nav.addEventListener('click', function (e) { if (e.target.closest('.nav-btn, a')) closeNav(); });
  }

  function initAll() { build(); buildDrawer(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else { initAll(); }
})();
