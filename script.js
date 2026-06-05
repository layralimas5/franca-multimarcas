/* ============================================================
   França Multimarcas — Scripts
   ============================================================ */

/* === CUSTOM CURSOR === */
(function initCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* === NAVBAR — scroll state === */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* === MOBILE MENU === */
(function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu   = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;

  const open = () => {
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    toggle.classList.contains('open') ? close() : open();
  });

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();


/* === HERO SLIDESHOW === */
(function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;

  let current = 0;

  const next = () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  };

  setInterval(next, 4500);
})();


/* === HERO ENTRANCE (GSAP) === */
(function initHeroAnimation() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll([
      '.hero-eyebrow',
      '.hero-title span',
      '.hero-rule',
      '.hero-tagline',
      '.hero-ctas',
      '.hero-scroll'
    ].join(',')).forEach(el => {
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
    return;
  }

  const run = () => {
    if (typeof gsap === 'undefined') {
      setTimeout(run, 100);
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.2 });

    tl.to('.hero-eyebrow', {
      opacity: 1, y: 0, duration: 0.7
    })
    .to('.ht-a', {
      opacity: 1, y: 0, duration: 0.9
    }, '-=0.3')
    .to('.ht-b', {
      opacity: 1, y: 0, duration: 0.9
    }, '-=0.65')
    .to('.hero-rule', {
      opacity: 1, scaleX: 1, duration: 0.6, transformOrigin: 'left'
    }, '-=0.4')
    .to('.hero-tagline', {
      opacity: 1, duration: 0.7
    }, '-=0.3')
    .to('.hero-ctas', {
      opacity: 1, duration: 0.7
    }, '-=0.4')
    .to('.hero-scroll', {
      opacity: 1, duration: 0.7
    }, '-=0.3');
  };

  if (document.readyState === 'complete') {
    run();
  } else {
    window.addEventListener('load', run);
  }
})();


/* === SCROLL REVEAL (IntersectionObserver) === */
(function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.style.getPropertyValue('--d') || '0s';
        el.style.transitionDelay = delay;
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
})();


/* === SMOOTH SCROLL for anchor links === */
(function initSmoothScroll() {
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;

  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();


/* ============================================================
   DADOS DOS PRODUTOS
   ============================================================ */
const PRODUTOS = {
  '01': {
    nome: 'Conjunto Lacoste Esportivo',
    categoria: 'Esporte',
    cor: 'Azul Royal / Branco',
    imagem: 'fotos/01.png',
    galeria: ['fotos/01.png'],
    descricao: 'Conjunto completo Lacoste com camiseta e bermuda. Tecido leve e respirável, ideal para o esporte e o dia a dia com muito estilo. Uma das peças mais buscadas da nossa coleção.',
    detalhes: [
      'Camiseta em malha premium com logo Lacoste bordado',
      'Bermuda com elástico ajustável e cadarço',
      'Detalhe Lacoste na manga com faixa lateral',
      'Tecido 100% Poliéster de alta qualidade',
      'Produto original com etiqueta autenticada',
    ],
    tamanhos: ['P', 'M', 'G', 'GG'],
    avaliacoes: [
      {
        nome: 'Rafael S.',
        nota: 5,
        texto: 'Produto perfeito! Chegou rapidinho e a qualidade é incrível. O tecido é leve, confortável e o acabamento é impecável. Com certeza vou comprar mais.',
        data: 'Maio 2026',
      },
      {
        nome: 'Diego M.',
        nota: 5,
        texto: 'Comprei o tamanho G e ficou ótimo. O logo Lacoste é bordado e muito bem feito, produto original mesmo. Estou muito satisfeito com a compra.',
        data: 'Abril 2026',
      },
      {
        nome: 'Lucas P.',
        nota: 4,
        texto: 'Ótimo conjunto, leve e confortável tanto pra academia quanto pra sair. O atendimento foi super rápido. Valeu muito a pena!',
        data: 'Março 2026',
      },
    ],
  },
  '02': {
    nome: 'Conjunto Lacoste Premium',
    categoria: 'Esporte',
    cor: 'Preto / Verde',
    imagem: 'fotos/02.png',
    galeria: ['fotos/02.png'],
    descricao: 'Conjunto Lacoste na coloração preta com detalhes verdes. Sofisticado e confortável para qualquer ocasião esportiva ou casual. Um look que combina estilo e funcionalidade.',
    detalhes: [
      'Camiseta com estampa Lacoste exclusiva no peito',
      'Bermuda com faixa lateral verde e branca',
      'Logo Lacoste bordado na bermuda',
      'Tecido 100% Poliéster respirável',
      'Produto original com etiqueta autenticada',
    ],
    tamanhos: ['P', 'M', 'G', 'GG'],
    avaliacoes: [
      {
        nome: 'Thiago R.',
        nota: 5,
        texto: 'Qualidade excepcional. O preto com detalhe verde ficou muito bonito. Já usei em treino e saída e sempre recebo elogios. Recomendo muito!',
        data: 'Maio 2026',
      },
      {
        nome: 'Mateus A.',
        nota: 5,
        texto: 'Produto original, entrega rápida. A bermuda tem um caimento muito bom e o tecido é de primeira. Voltarei a comprar com certeza.',
        data: 'Abril 2026',
      },
      {
        nome: 'Vinicius C.',
        nota: 4,
        texto: 'Muito bom o conjunto. Tecido agradável, costura firme. Entregou o que prometeu. Só queria mais opções de tamanho.',
        data: 'Fevereiro 2026',
      },
    ],
  },
  '03': {
    nome: 'Conjunto Lacoste All Black',
    categoria: 'Casual',
    cor: 'Preto / Azul',
    imagem: 'fotos/03.png',
    galeria: ['fotos/03.png'],
    descricao: 'Conjunto Lacoste all black com detalhe azul. O look perfeito para quem quer conforto sem abrir mão do estilo. Versátil para o esporte e para o dia a dia.',
    detalhes: [
      'Camiseta lisa em tecido premium Lacoste',
      'Bermuda com detalhe lateral azul e verde',
      'Logo Lacoste bordado no peito',
      'Tecido 100% Poliéster de primeira linha',
      'Produto original com etiqueta autenticada',
    ],
    tamanhos: ['P', 'M', 'G', 'GG'],
    avaliacoes: [
      {
        nome: 'Anderson F.',
        nota: 5,
        texto: 'All black é sempre elegante e esse conjunto entregou isso perfeitamente. Qualidade excelente, tecido macio e caimento impecável.',
        data: 'Junho 2026',
      },
      {
        nome: 'Caio B.',
        nota: 5,
        texto: 'Produto original, sem dúvida. O acabamento é muito bom. Usei no final de semana e todos perguntaram onde comprei. Super indico!',
        data: 'Abril 2026',
      },
      {
        nome: 'Bruno L.',
        nota: 4,
        texto: 'Conjunto muito versátil. Uso tanto na academia quanto no dia a dia. O tecido é leve e agradável na pele. Ótima compra.',
        data: 'Março 2026',
      },
    ],
  },
  '04': {
    nome: 'Look Verão Casual',
    categoria: 'Casual',
    cor: 'Off White / Amarelo',
    imagem: 'fotos/04.png',
    galeria: ['fotos/04.png'],
    descricao: 'Conjunto leve e despojado para os dias quentes. Camisa de manga curta com bermuda confortável — estilo praia sem perder a elegância. Ideal para quem busca leveza com personalidade.',
    detalhes: [
      'Camisa de botão manga curta em tecido respirável',
      'Bermuda ampla de tecido leve e confortável',
      'Caimento relaxado e moderno',
      'Composição: algodão e linho',
      'Ideal para verão, praia e passeios',
    ],
    tamanhos: ['P', 'M', 'G', 'GG'],
    avaliacoes: [
      {
        nome: 'Felipe M.',
        nota: 5,
        texto: 'Look de verão perfeito! Tecido leve, caimento ótimo. Usei na praia e ficou incrível. A combinação off white com amarelo é muito estilosa.',
        data: 'Maio 2026',
      },
      {
        nome: 'Gustavo T.',
        nota: 4,
        texto: 'Conjunto muito bonito e confortável pra o verão. O algodão e linho são ideais pro calor do ES. Entrega foi rápida e produto bem embalado.',
        data: 'Abril 2026',
      },
      {
        nome: 'Ricardo N.',
        nota: 5,
        texto: 'Excelente qualidade! Lavou muito bem, não desbotou e o caimento continua ótimo. Vale muito a pena. Já indiquei pra vários amigos.',
        data: 'Março 2026',
      },
    ],
  },
};


/* ============================================================
   PÁGINA DE PRODUTO — INICIALIZAÇÃO DINÂMICA
   ============================================================ */
(function initProdutoPage() {
  if (!document.getElementById('produto-detalhe')) return;

  /* Número de WhatsApp da loja — atualizar com o número real */
  const WHATSAPP_NUM = '5527999999999';

  const params = new URLSearchParams(window.location.search);
  const id     = params.get('id');
  const prod   = PRODUTOS[id];

  if (!prod) {
    window.location.href = 'index.html';
    return;
  }

  /* ---------- Título da página ---------- */
  document.getElementById('page-title').textContent =
    prod.nome + ' — França Multimarcas';

  /* ---------- Galeria de imagens ---------- */
  const mainImg   = document.getElementById('p-img-main');
  const thumbsDiv = document.getElementById('p-thumbs');

  mainImg.src = prod.galeria[0];
  mainImg.alt = prod.nome;

  if (prod.galeria.length > 1) {
    prod.galeria.forEach((src, i) => {
      const btn = document.createElement('button');
      btn.className = 'galeria-thumb' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-label', prod.nome + ' foto ' + (i + 1));
      btn.innerHTML = `<img src="${src}" alt="" loading="lazy" />`;
      btn.addEventListener('click', () => {
        mainImg.src = src;
        thumbsDiv.querySelectorAll('.galeria-thumb').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
      });
      thumbsDiv.appendChild(btn);
    });
  }

  /* ---------- Textos ---------- */
  document.getElementById('p-cat').textContent  = prod.categoria;
  document.getElementById('p-nome').textContent = prod.nome;
  document.getElementById('p-cor').textContent  = '● ' + prod.cor;
  document.getElementById('p-desc').textContent = prod.descricao;

  /* ---------- Detalhes (lista com checkmarks) ---------- */
  const detDiv = document.getElementById('p-detalhes');
  const ul = document.createElement('ul');
  prod.detalhes.forEach(d => {
    const li = document.createElement('li');
    li.textContent = d;
    ul.appendChild(li);
  });
  detDiv.appendChild(ul);

  /* ---------- Tamanhos ---------- */
  const sizesDiv = document.getElementById('p-sizes');
  prod.tamanhos.forEach((t, i) => {
    const btn = document.createElement('button');
    btn.className = 'size-btn' + (i === 0 ? ' active' : '');
    btn.textContent = t;
    btn.addEventListener('click', () => {
      sizesDiv.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
    sizesDiv.appendChild(btn);
  });

  /* ---------- Quantidade ---------- */
  let qty = 1;
  const qtyValue = document.getElementById('qty-value');

  document.getElementById('qty-minus').addEventListener('click', () => {
    if (qty > 1) { qty--; qtyValue.textContent = qty; }
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    if (qty < 10) { qty++; qtyValue.textContent = qty; }
  });

  /* ---------- Carrinho (sessionStorage) ---------- */
  const cartCountEl = document.getElementById('cart-count');
  const cartToast   = document.getElementById('cart-toast');
  let cart = [];
  try { cart = JSON.parse(sessionStorage.getItem('fm-cart') || '[]'); } catch (e) { cart = []; }

  function updateCartBadge() {
    const total = cart.reduce((s, item) => s + item.qty, 0);
    cartCountEl.textContent = total;
    cartCountEl.hidden = total === 0;
  }
  updateCartBadge();

  function getSelectedSize() {
    var active = sizesDiv.querySelector('.size-btn.active');
    return active ? active.textContent : prod.tamanhos[0];
  }

  document.getElementById('btn-cart').addEventListener('click', () => {
    const tamanho = getSelectedSize();
    const existing = cart.find(i => i.id === id && i.tamanho === tamanho);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, nome: prod.nome, tamanho, qty, imagem: prod.imagem });
    }
    try { sessionStorage.setItem('fm-cart', JSON.stringify(cart)); } catch (e) {}
    updateCartBadge();

    cartToast.classList.add('show');
    clearTimeout(cartToast._timer);
    cartToast._timer = setTimeout(() => cartToast.classList.remove('show'), 2500);
  });

  /* ---------- Botão WhatsApp (produto individual) ---------- */
  document.getElementById('p-whatsapp').addEventListener('click', e => {
    e.preventDefault();
    const tamanho = getSelectedSize();
    const msg = `Olá! Tenho interesse no produto:\n\n*${prod.nome}*\nTamanho: ${tamanho}\nQuantidade: ${qty}\n\nPoderia verificar a disponibilidade e o preço?`;
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  /* ---------- Ícone do carrinho → WhatsApp com todos os itens ---------- */
  const navCartEl = document.getElementById('nav-cart');
  if (navCartEl) {
    navCartEl.addEventListener('click', function(e) {
      e.preventDefault();
      if (!cart.length) return;
      const linhas = cart.map(i => `• ${i.nome} — Tam. ${i.tamanho} (Qtd: ${i.qty})`).join('\n');
      const msg = `Olá! Gostaria de consultar os seguintes itens:\n\n${linhas}\n\nPoderia verificar disponibilidade e preços?`;
      window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------- Avaliações ---------- */
  function renderStars(nota) {
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="star${i < Math.round(nota) ? ' filled' : ''}">★</span>`
    ).join('');
  }

  const avResumo = document.getElementById('av-resumo');
  const avLista  = document.getElementById('avaliacoes-lista');

  if (prod.avaliacoes && prod.avaliacoes.length) {
    const avg = prod.avaliacoes.reduce((s, a) => s + a.nota, 0) / prod.avaliacoes.length;
    avResumo.innerHTML = `
      <div class="av-nota">${avg.toFixed(1)}</div>
      <div class="av-stars-wrap">
        <div class="av-stars">${renderStars(avg)}</div>
        <div class="av-count">${prod.avaliacoes.length} avaliações</div>
      </div>
    `;

    prod.avaliacoes.forEach(av => {
      const div = document.createElement('div');
      div.className = 'avaliacao-card';
      div.innerHTML = `
        <div class="av-header">
          <div class="av-avatar">${av.nome.charAt(0)}</div>
          <div class="av-meta">
            <p class="av-nome">${av.nome}</p>
            <p class="av-data">${av.data}</p>
          </div>
          <div class="av-stars">${renderStars(av.nota)}</div>
        </div>
        <p class="av-texto">${av.texto}</p>
      `;
      avLista.appendChild(div);
    });
  }

  /* ---------- Relacionados — todos exceto o atual ---------- */
  const relGrid = document.getElementById('relacionados-grid');
  Object.entries(PRODUTOS)
    .filter(([key]) => key !== id)
    .forEach(([key, p]) => {
      const a = document.createElement('a');
      a.href = 'produto.html?id=' + key;
      a.className = 'gallery-item';

      a.innerHTML = `
        <div class="gallery-img">
          <img src="${p.imagem}" alt="${p.nome}" loading="lazy" />
          <div class="gallery-hover"><span>Ver detalhes →</span></div>
        </div>
        <div class="gallery-info">
          <span class="cat-badge">${p.categoria}</span>
          <h4>${p.nome}</h4>
          <span class="gallery-price">Consultar preço</span>
        </div>
      `;
      relGrid.appendChild(a);
    });

  /* O conteúdo aparece imediatamente — sem animação GSAP que tornava tudo invisible */
  document.getElementById('produto-detalhe').classList.add('produto-loaded');
})();
