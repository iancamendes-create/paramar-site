(function () {
  // ===== VENDEDORES =====
  // phone: só números, com 55 + DDD.
  const SELLERS = [
    { name: 'Rebeca Araújo', phone: '5571992595446', display: '(71) 99259-5446' },
    { name: 'Adielson Aquino', phone: '5571981092272', display: '(71) 98109-2272' }
  ];

  // ===== BEBIDAS DA LANDING (sem preço) =====
  // pending: true = ainda sem foto/nome final, não aparece na página.
  const PRODUCTS = [
    {
      id: 'paramana-london',
      name: 'Paramana London Dry Gin',
      category: 'Gins',
      volume: '700ml',
      description: 'Seco, cítrico e herbal, o clássico da casa, feito para uma gin-tônica que dura até o último raio de sol.',
      img: 'paramana-london-garrafa.jpg',
      imgHover: 'paramana-london-drink.jpg'
    },
    {
      id: 'paramana-isle-dry',
      name: 'Paramana Isle Dry Gin',
      category: 'Gins',
      volume: '700ml',
      description: 'Frescor de ilha num dry gin leve e aromático, que carrega a Baía de Todos-os-Santos em cada dose. Pede limão, alecrim e fim de tarde.',
      img: 'isle-dry-novo.jpg',
      imgHover: 'isle-dry-drink.jpg'
    },
    {
      id: 'paramana-isle-frutas-tropicais',
      name: 'Paramana Isle Frutas Tropicais',
      category: 'Gins',
      volume: '700ml',
      description: 'Maracujá, manga, abacaxi e coco num gin solar, com cara de verão baiano. Vai bem com tônica, gelo e uma folha de hortelã.',
      img: 'isle-frutas-tropicais.jpg',
      imgHover: 'isle-frutas-tropicais-drink.jpg'
    },
    {
      id: 'paramana-isle-frutas-vermelhas',
      name: 'Paramana Isle Frutas Vermelhas',
      category: 'Gins',
      volume: '700ml',
      description: 'Morango, framboesa e mirtilo num gin vibrante, doce na medida certa para taças que colorem a tarde.',
      img: 'isle-frutas-vermelhas.jpg',
      imgHover: 'isle-frutas-vermelhas-drink.jpg'
    },
    {
      id: 'saints-bay-original',
      name: "Vodka Saints' Bay Original",
      category: 'Vodkas',
      volume: '980ml',
      description: 'Pura e direta, com leveza que combina com maré alta. Rótulo novo, com a Baía de Todos-os-Santos ao entardecer.',
      img: 'saints-bay-original-novo.jpg',
      imgHover: 'saints-bay-original-drink.jpg'
    },
    {
      id: 'maria-guarda-classica',
      name: 'Cachaça Maria Guarda Clássica',
      category: 'Cachaças',
      volume: '700ml',
      description: 'Leve, transparente, tradicional, feita para a caipirinha perfeita de verão.',
      img: 'maria-guarda-classica-garrafa.jpg',
      imgHover: 'maria-guarda-classica-drink.jpg'
    },
    {
      id: 'maria-guarda-amburana',
      name: 'Cachaça Maria Guarda Amburana',
      category: 'Cachaças',
      volume: '750ml',
      description: 'Dourada e encorpada, envelhecida em amburana, pede copo baixo, gelo grande e conversa longa.',
      img: 'maria-guarda-amburana-garrafa.jpg'
    },
    {
      id: 'paramana-negroni',
      name: 'Paramana Negroni',
      category: 'Coquetéis prontos',
      volume: '700ml',
      description: 'O clássico italiano engarrafado com a assinatura Paramana, pronto pra servir com gelo grande e twist de laranja.',
      img: 'paramana-negroni-garrafa.jpg',
      imgHover: 'paramana-negroni-drink.jpg',
      badge: 'Mais vendido'
    }
  ];

  const CATEGORY_ORDER = ['Gins', 'Vodkas', 'Cachaças', 'Coquetéis prontos'];
  const IMG_BASE = '../assets/images/produtos/';
  const visibleProducts = PRODUCTS.filter(p => !p.pending);
  const findProduct = id => visibleProducts.find(p => p.id === id);

  let chosenProduct = null;

  // ===== WHATSAPP =====
  function waLink(seller) {
    const first = seller.name.split(' ')[0];
    let msg = 'Olá, ' + first + '! Vim pela página da Paramar';
    msg += chosenProduct ? ' e quero comprar o ' + chosenProduct.name + '.' : ' e quero conhecer as bebidas.';
    return 'https://wa.me/' + seller.phone + '?text=' + encodeURIComponent(msg);
  }

  function renderSellers() {
    const grid = document.getElementById('lp-seller-grid');
    if (!grid) return;
    grid.innerHTML = SELLERS.map((s, i) => {
      const initials = s.name.split(' ').map(w => w[0]).slice(0, 2).join('');
      return `
        <article class="lp-seller">
          <div class="lp-seller__avatar" aria-hidden="true">${initials}</div>
          <h3 class="lp-seller__name">${s.name}</h3>
          <p class="lp-seller__phone">${s.display}</p>
          <a class="btn btn--primary lp-seller__btn" data-seller="${i}" href="${waLink(s)}" target="_blank" rel="noopener">Chamar no WhatsApp</a>
        </article>`;
    }).join('');
  }

  function refreshSellerLinks() {
    document.querySelectorAll('.lp-seller__btn').forEach(a => {
      a.href = waLink(SELLERS[Number(a.dataset.seller)]);
    });
  }

  function chooseProduct(product) {
    chosenProduct = product;
    const box = document.getElementById('lp-choice');
    const name = document.getElementById('lp-choice-name');
    if (box && name) {
      name.textContent = product ? product.name : '';
      box.hidden = !product;
    }
    refreshSellerLinks();
    if (product) {
      closeModal();
      const target = document.getElementById('vendedores');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ===== VITRINE =====
  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    CATEGORY_ORDER.forEach(category => {
      const items = visibleProducts.filter(p => p.category === category);
      if (!items.length) return;

      const heading = document.createElement('h3');
      heading.className = 'product-category';
      heading.textContent = category;
      grid.appendChild(heading);

      const row = document.createElement('div');
      row.className = 'product-row';

      items.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.dataset.id = product.id;

        const media = document.createElement('div');
        media.className = 'product-card__media';
        media.innerHTML = `<img src="${IMG_BASE + product.img}" alt="${product.name}" loading="lazy" class="product-card__img product-card__img--base">`;
        if (product.imgHover) {
          card.classList.add('has-hover');
          media.innerHTML += `<img src="${IMG_BASE + product.imgHover}" alt="${product.name}, outro ângulo" loading="lazy" class="product-card__img product-card__img--hover">`;
        }
        if (product.badge) {
          media.innerHTML += `<span class="product-card__badge">${product.badge}</span>`;
        }
        card.appendChild(media);

        const body = document.createElement('div');
        body.className = 'product-card__body';
        body.innerHTML = `
          <p class="product-card__volume">${product.volume}</p>
          <h4 class="product-card__name">${product.name}</h4>
          <p class="product-card__desc">${product.description}</p>
          <div class="product-card__footer lp-card-footer">
            <button type="button" class="btn btn--primary btn--small product-card__buy" data-id="${product.id}">Quero essa garrafa</button>
          </div>`;
        card.appendChild(body);
        row.appendChild(card);
      });

      grid.appendChild(row);
    });

    grid.addEventListener('click', function (e) {
      const buyBtn = e.target.closest('.product-card__buy');
      if (buyBtn) { chooseProduct(findProduct(buyBtn.dataset.id)); return; }
      const card = e.target.closest('.product-card');
      if (card) { const p = findProduct(card.dataset.id); if (p) openModal(p); }
    });

    // Celular/tablet: alterna as fotos sozinho, já que não existe hover
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
      document.querySelectorAll('.product-card.has-hover').forEach(card => {
        setInterval(() => card.classList.toggle('is-showing-hover'), 2500);
      });
    }
  }

  // ===== MODAL =====
  let modalOverlay, modal, currentModalProduct = null;

  function initModal() {
    modalOverlay = document.getElementById('product-modal-overlay');
    modal = document.getElementById('product-modal');
    if (!modal) return;
    document.getElementById('product-modal-close').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    document.getElementById('product-modal-buy').addEventListener('click', () => {
      if (currentModalProduct) chooseProduct(currentModalProduct);
    });
  }

  function openModal(product) {
    if (!modal) return;
    currentModalProduct = product;
    const img = document.getElementById('product-modal-img');
    img.src = IMG_BASE + product.img;
    img.alt = product.name;
    const badge = document.getElementById('product-modal-badge');
    badge.textContent = product.badge || '';
    badge.hidden = !product.badge;
    document.getElementById('product-modal-category').textContent = product.category;
    document.getElementById('product-modal-name').textContent = product.name;
    document.getElementById('product-modal-volume').textContent = product.volume;
    document.getElementById('product-modal-desc').textContent = product.description;
    modalOverlay.hidden = false;
    modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    if (!modal) return;
    modalOverlay.hidden = true;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    currentModalProduct = null;
  }

  // ===== NAVEGAÇÃO, MENU E SOM DO HERO =====
  function closeNav() {
    const nav = document.getElementById('header-nav');
    const toggle = document.getElementById('nav-toggle');
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function initNav() {
    const nav = document.getElementById('header-nav');
    const toggle = document.getElementById('nav-toggle');
    if (nav && toggle) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      closeNav();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function initHeroSound() {
    const video = document.querySelector('.hero__video');
    const toggle = document.getElementById('hero-sound-toggle');
    if (!video || !toggle) return;
    toggle.addEventListener('click', () => {
      video.muted = !video.muted;
      if (!video.muted) video.play().catch(() => { video.muted = true; });
      toggle.classList.toggle('is-unmuted', !video.muted);
      toggle.textContent = video.muted ? '🔇 Ativar som' : '🔊 Silenciar';
      toggle.setAttribute('aria-label', video.muted ? 'Ativar som do vídeo' : 'Silenciar o vídeo');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initHeroSound();
    initModal();
    renderProducts();
    renderSellers();
    document.querySelectorAll('[data-want-product]').forEach(el => {
      el.addEventListener('click', () => chooseProduct(findProduct(el.dataset.wantProduct)));
    });
    const clear = document.getElementById('lp-choice-clear');
    if (clear) clear.addEventListener('click', () => chooseProduct(null));
  });
})();
