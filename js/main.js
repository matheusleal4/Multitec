/* FULANS · comportamento do site (sem dependências) */
(function () {
  'use strict';

  var C = window.FULANS_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function waLink(msg) {
    var base = 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '');
    return msg ? base + '?text=' + encodeURIComponent(msg) : base;
  }

  /* ---------- dados do config.js ---------- */
  $$('[data-bind]').forEach(function (el) {
    var v = C[el.getAttribute('data-bind')];
    if (v) el.textContent = v;
  });

  $$('[data-wa]').forEach(function (el) {
    el.href = waLink(el.getAttribute('data-wa') || C.mensagemPadrao);
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var handle = String(C.instagram || '').replace('@', '');
  $$('[data-ig]').forEach(function (el) {
    el.href = 'https://instagram.com/' + handle;
    el.target = '_blank';
    el.rel = 'noopener';
  });
  $$('[data-ig-text]').forEach(function (el) { el.textContent = '@' + handle; });

  $$('[data-mail]').forEach(function (el) { el.href = 'mailto:' + (C.email || ''); });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- opções do formulário ---------- */
  var selEquip = $('#equipamento');
  if (selEquip) {
    (C.equipamentos || []).forEach(function (nome) {
      var o = document.createElement('option');
      o.value = nome;
      o.textContent = nome;
      selEquip.appendChild(o);
    });
  }

  /* ---------- planos ---------- */
  var grid = $('#planosGrid');
  if (grid) {
    (C.planos || []).forEach(function (p) {
      var el = document.createElement('article');
      el.className = 'plan' + (p.destaque ? ' featured' : '');
      var h = '';
      if (p.destaque) h += '<span class="badge">' + esc(p.selo || 'Mais escolhido') + '</span>';
      h += '<h3>' + esc(p.nome) + '</h3>';
      h += '<p class="plan-desc">' + esc(p.descricao) + '</p>';
      h += '<div class="price"><strong>' + esc(p.preco) + '</strong>' +
           (p.periodo ? '<span>' + esc(p.periodo) + '</span>' : '') + '</div>';
      h += '<ul class="plan-list">' + (p.itens || []).map(function (i) {
        return '<li><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg><span>' + esc(i) + '</span></li>';
      }).join('') + '</ul>';
      h += '<a class="btn ' + (p.destaque ? 'primary' : 'ghost') + ' block" target="_blank" rel="noopener" href="' +
           esc(waLink('Olá! Tenho interesse no plano ' + p.nome + ' da FULANS.')) + '">' +
           esc(p.botao || 'Quero este plano') + '</a>';
      el.innerHTML = h;
      grid.appendChild(el);
    });
  }

  /* ---------- pré-seleciona o equipamento ao clicar num serviço ---------- */
  $$('[data-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (selEquip) selEquip.value = el.getAttribute('data-service');
    });
  });

  /* ---------- formulário de agendamento -> WhatsApp ---------- */
  var form = $('#formAgendar');
  if (form) {
    var d = new Date();
    var hoje = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    form.elements['dia'].min = hoje;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var f = form.elements;
      var linhas = [
        'Olá! Gostaria de agendar uma manutenção.',
        '',
        '*Nome:* ' + f.nome.value.trim(),
        '*Equipamento:* ' + f.equipamento.value
      ];
      if (f.modelo.value.trim()) linhas.push('*Marca/modelo:* ' + f.modelo.value.trim());
      linhas.push('*Problema:* ' + f.problema.value.trim());
      if (f.dia.value) {
        var p = f.dia.value.split('-');
        linhas.push('*Melhor dia:* ' + p[2] + '/' + p[1] + '/' + p[0]);
      }
      if (f.periodo.value) linhas.push('*Período:* ' + f.periodo.value);
      if (f.contato.value.trim()) linhas.push('*Meu WhatsApp:* ' + f.contato.value.trim());

      var url = waLink(linhas.join('\n'));
      var w = window.open(url, '_blank');
      if (!w) window.location.href = url;

      var ok = $('#formOk');
      if (ok) ok.classList.add('show');
    });
  }

  /* ---------- cabeçalho e menu mobile ---------- */
  var header = $('#header');
  var menuBtn = $('#menuBtn');

  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    header.classList.toggle('open', open);
    document.body.classList.toggle('no-scroll', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- link ativo conforme a seção ---------- */
  var links = $$('.nav .link');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- animação de entrada ---------- */
  ['.bento', '.steps', '.plans', '.contact-grid'].forEach(function (sel) {
    var c = $(sel);
    if (!c) return;
    Array.prototype.forEach.call(c.children, function (ch, i) { ch.style.setProperty('--d', i); });
  });
  var reveals = $$('.reveal, .bento > *, .steps > *, .plans > *, .contact-grid > *');
  reveals.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- brilho que segue o mouse nos cards ---------- */
  $$('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
