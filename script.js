(() => {
  const menu = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('[data-nav-links]');
  const navTools = document.querySelector('.nav-tools');

  if (menu && links) {
    navTools?.querySelectorAll('a').forEach((tool) => {
      const mobileTool = tool.cloneNode(true);
      mobileTool.classList.add('mobile-nav-tool');
      links.append(mobileTool);
    });

    const closeMenu = () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu';
    };

    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        menu.focus();
      }
    });
    links.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
  }

  const galleryMain = document.querySelector('[data-gallery-main]');
  const thumbs = [...document.querySelectorAll('[data-gallery-thumb]')];
  const gallerySourceSets = {
    'assets/vault-hero-brass.jpg': 'assets/vault-hero-brass-640.jpg 640w, assets/vault-hero-brass-1280.jpg 1280w, assets/vault-hero-brass.jpg 1568w',
    'assets/vault-hero-steel.jpg': 'assets/vault-hero-steel-640.jpg 640w, assets/vault-hero-steel-1280.jpg 1280w, assets/vault-hero-steel.jpg 1536w',
    'assets/vault-interior-capacity.jpg': 'assets/vault-interior-capacity-640.jpg 640w, assets/vault-interior-capacity-960.jpg 960w, assets/vault-interior-capacity.jpg 1254w',
    'assets/vault-worn-scale.jpg': 'assets/vault-worn-scale-640.jpg 640w, assets/vault-worn-scale-960.jpg 960w, assets/vault-worn-scale.jpg 1024w'
  };
  const selectGalleryImage = (source, alt, activeThumb) => {
    if (!galleryMain) return;
    galleryMain.src = source;
    galleryMain.srcset = gallerySourceSets[source] || '';
    galleryMain.alt = alt;
    thumbs.forEach((item) => item.setAttribute('aria-current', String(item === activeThumb)));
  };

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      selectGalleryImage(thumb.dataset.src, thumb.dataset.alt || '', thumb);
    });
  });

  const orderLink = document.querySelector('.product-actions .button');
  const productTitle = document.querySelector('#product-title')?.textContent.replace(/\s+/g, ' ').trim();
  const price = document.querySelector('.product-panel .price');
  const hardwareOptions = [...document.querySelectorAll('input[name="hardware"]')];
  const sizeOptions = [...document.querySelectorAll('input[name="size"]')];

  const updateOrderLink = () => {
    if (!orderLink || !productTitle) return;
    const selection = document.querySelector('input[name="hardware"]:checked, input[name="size"]:checked');
    const selectedLabel = selection?.value || '';
    const params = new URLSearchParams({ object: productTitle });
    if (selectedLabel) params.set('selection', selectedLabel);
    orderLink.href = `contact.html?${params.toString()}`;
  };

  hardwareOptions.forEach((option) => {
    option.addEventListener('change', () => {
      const isSteel = option.value === 'Blackened Steel';
      const file = isSteel ? 'assets/vault-hero-steel.jpg' : 'assets/vault-hero-brass.jpg';
      const alt = `AI-generated visual of The Vault Crossbody with ${isSteel ? 'blackened steel' : 'burnished brass'} hardware; final photography pending physical sample approval`;
      const matchingThumb = thumbs.find((thumb) => thumb.dataset.src === file);
      selectGalleryImage(file, alt, matchingThumb);
      if (price) price.textContent = isSteel ? '£625' : '£545';
      updateOrderLink();
    });
  });
  sizeOptions.forEach((option) => option.addEventListener('change', updateOrderLink));
  updateOrderLink();

  const lookup = document.querySelector('[data-object-search]');
  if (lookup) {
    const cards = [...document.querySelectorAll('[data-object-card]')];
    const count = document.querySelector('[data-search-status]');
    const filterObjects = () => {
      const query = lookup.value.trim().toLocaleLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const matches = !query || card.textContent.toLocaleLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      if (count) count.textContent = `${visible} ${visible === 1 ? 'object' : 'objects'} shown`;
    };
    lookup.addEventListener('input', filterObjects);
    filterObjects();
    const focusLookup = () => requestAnimationFrame(() => {
      lookup.focus({ preventScroll: true });
      lookup.scrollIntoView({ block: 'center' });
    });
    if (location.hash === '#lookup') focusLookup();
    document.querySelectorAll('a[href="#lookup"]').forEach((link) => {
      link.addEventListener('click', focusLookup);
    });
  }

  const params = new URLSearchParams(location.search);
  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    const subject = form.querySelector('[name="subject"]');
    const message = form.querySelector('[name="message"]');
    const object = params.get('object');
    const selection = params.get('selection');
    if (object && subject) subject.value = `Order enquiry — ${object}`;
    if (object && message) message.value = `I would like to enquire about ${object}${selection ? ` (${selection})` : ''}.`;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const mailSubject = String(data.get('subject') || 'Brazen Wear Atelier enquiry');
      const body = [...data.entries()]
        .filter(([key, value]) => key !== 'subject' && key !== 'consent' && String(value).trim())
        .map(([key, value]) => `${key.charAt(0).toUpperCase()}${key.slice(1)}: ${value}`)
        .join('\n');
      const status = form.querySelector('[data-form-status]');
      const emailLink = form.querySelector('[data-email-link]');
      const emailHref = `mailto:atelier@brazenwear.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
      if (status) {
        status.textContent = 'Your enquiry is prepared. Use the button below to open it in your email application.';
        status.hidden = false;
      }
      if (emailLink) {
        emailLink.href = emailHref;
        emailLink.hidden = false;
        emailLink.focus();
      }
    });
  });
})();
