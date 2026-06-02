document.addEventListener('DOMContentLoaded', () => {

    // ─── Mobile Menu ───────────────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const bars = hamburger.querySelectorAll('.bar');
            if (bars.length >= 3) {
                if (mobileMenu.classList.contains('active')) {
                    bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                    bars[1].style.opacity = '0';
                    bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
                } else {
                    bars[0].style.transform = 'none';
                    bars[1].style.opacity = '1';
                    bars[2].style.transform = 'none';
                }
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const bars = hamburger.querySelectorAll('.bar');
                if (bars.length >= 3) {
                    bars[0].style.transform = 'none';
                    bars[1].style.opacity = '1';
                    bars[2].style.transform = 'none';
                }
            });
        });
    }

    // ─── Navbar Scroll ─────────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ─── Product Filtering ─────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');
                productCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || filterValue === category) {
                        card.style.display = 'block';
                        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0) scale(1)'; }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px) scale(0.95)';
                        setTimeout(() => { card.style.display = 'none'; }, 300);
                    }
                });
            });
        });
    }

    // ─── Scroll Reveal ─────────────────────────────────────────────
    if (typeof IntersectionObserver !== 'undefined') {
        const appearOnScroll = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.reveal').forEach(el => appearOnScroll.observe(el));
    } else {
        // Fallback for older browsers
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    // ─── Cart State ────────────────────────────────────────────────
    let cart = [];

    const cartBadge    = document.getElementById('cartBadge');
    const cartItems    = document.getElementById('cartItems');
    const cartEmpty    = document.getElementById('cartEmpty');
    const cartFooter   = document.getElementById('cartFooter');
    const cartTotal    = document.getElementById('cartTotalPrice');
    const cartDrawer   = document.getElementById('cartDrawer');
    const cartOverlay  = document.getElementById('cartOverlay');
    const navCartBtn   = document.getElementById('navCartBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartEmptyShop = document.getElementById('cartEmptyShop');

    function openCart() {
        if (cartDrawer && cartOverlay) {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    function closeCart() {
        if (cartDrawer && cartOverlay) {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (navCartBtn) navCartBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (cartEmptyShop) cartEmptyShop.addEventListener('click', closeCart);

    function updateCartUI() {
        if (!cartBadge || !cartItems || !cartEmpty || !cartFooter || !cartTotal) return;

        // Badge
        const totalQty = cart.reduce((s, i) => s + i.qty, 0);
        if (totalQty > 0) {
            cartBadge.style.display = 'flex';
            cartBadge.textContent = totalQty;
        } else {
            cartBadge.style.display = 'none';
        }

        // Items list
        const existingItems = cartItems.querySelectorAll('.cart-item');
        existingItems.forEach(el => el.remove());

        if (cart.length === 0) {
            cartEmpty.style.display = 'flex';
            cartFooter.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartFooter.style.display = 'flex';

            cart.forEach((item, idx) => {
                const el = document.createElement('div');
                el.className = 'cart-item';

                const img = document.createElement('img');
                img.src = item.img || '';
                img.alt = item.name || '';
                img.className = 'cart-item-img';

                const details = document.createElement('div');
                details.className = 'cart-item-details';

                const nameDiv = document.createElement('div');
                nameDiv.className = 'cart-item-name';
                nameDiv.textContent = item.name || '';

                const metaDiv = document.createElement('div');
                metaDiv.className = 'cart-item-meta';
                metaDiv.textContent = `المقاس: ${item.size || ''} | الكمية: ${item.qty || 1}`;

                const priceDiv = document.createElement('div');
                priceDiv.className = 'cart-item-price';
                const totalItemPrice = (parseInt(item.price) || 0) * (parseInt(item.qty) || 1);
                priceDiv.textContent = `${totalItemPrice.toLocaleString()} ج.م`;

                details.appendChild(nameDiv);
                details.appendChild(metaDiv);
                details.appendChild(priceDiv);

                const removeBtn = document.createElement('button');
                removeBtn.className = 'cart-item-remove';
                removeBtn.setAttribute('data-idx', idx.toString());
                removeBtn.setAttribute('aria-label', 'حذف');
                removeBtn.textContent = '✕';

                el.appendChild(img);
                el.appendChild(details);
                el.appendChild(removeBtn);

                cartItems.appendChild(el);
            });

            // Remove buttons
            cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    cart.splice(parseInt(btn.getAttribute('data-idx')), 1);
                    updateCartUI();
                });
            });

            // Total
            const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
            cartTotal.textContent = total.toLocaleString() + ' ج.م';
        }
    }

    function addToCart(name, price, img, size, qty) {
        const existing = cart.find(i => i.name === name && i.size === size);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ name, price: parseInt(price), img, size, qty });
        }
        updateCartUI();
        openCart();
    }

    // Quick-add from card cart button (default size M)
    document.querySelectorAll('.btn-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.product-card');
            if (!card) return;
            const name  = card.getAttribute('data-name');
            const price = card.getAttribute('data-price');
            const img   = card.getAttribute('data-img');
            if (!name) return;
            addToCart(name, price, img, 'M', 1);

            // Animate button
            btn.style.background = '#16a34a';
            btn.style.color = 'white';
            btn.style.borderColor = '#16a34a';
            setTimeout(() => {
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 900);
        });
    });

    // ─── Quick View Modal ──────────────────────────────────────────
    const modalOverlay  = document.getElementById('modalOverlay');
    const modalClose    = document.getElementById('modalClose');
    const modalImg      = document.getElementById('modalImg');
    const modalName     = document.getElementById('modalProductName');
    const modalPrice    = document.getElementById('modalProductPrice');
    const modalCategory = document.getElementById('modalCategoryBadge');
    const modalAddBtn   = document.getElementById('modalAddToCart');
    const qtyNum        = document.getElementById('qtyNum');
    const qtyMinus      = document.getElementById('qtyMinus');
    const qtyPlus       = document.getElementById('qtyPlus');
    let selectedSize = 'M';
    let modalProduct = {};

    function openModal(card) {
        if (!modalImg || !modalName || !modalPrice || !modalCategory || !modalOverlay || !qtyNum) return;
        
        const catElement = card.querySelector('.product-category');
        modalProduct = {
            name:  card.getAttribute('data-name'),
            price: card.getAttribute('data-price'),
            img:   card.getAttribute('data-img'),
            cat:   card.getAttribute('data-category-label') || (catElement ? catElement.textContent : ''),
        };
        modalImg.src       = modalProduct.img;
        modalImg.alt       = modalProduct.name;
        modalName.textContent  = modalProduct.name;
        modalPrice.textContent = parseInt(modalProduct.price).toLocaleString() + ' ج.م';
        modalCategory.textContent = modalProduct.cat;
        qtyNum.textContent = '1';
        // Reset sizes
        document.querySelectorAll('.size-btn').forEach(b => {
            if (b.getAttribute('data-size') === 'M') {
                b.classList.add('active');
            } else {
                b.classList.remove('active');
            }
        });
        selectedSize = 'M';
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Open modal on "عرض سريع"
    document.querySelectorAll('.btn-quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.product-card');
            if (card && card.getAttribute('data-name')) openModal(card);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => { 
            if (e.target === modalOverlay) closeModal(); 
        });
    }

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.getAttribute('data-size');
        });
    });

    // Qty
    if (qtyMinus && qtyNum) {
        qtyMinus.addEventListener('click', () => {
            const v = parseInt(qtyNum.textContent);
            if (v > 1) qtyNum.textContent = v - 1;
        });
    }
    
    if (qtyPlus && qtyNum) {
        qtyPlus.addEventListener('click', () => {
            qtyNum.textContent = parseInt(qtyNum.textContent) + 1;
        });
    }

    // Add from modal
    if (modalAddBtn && qtyNum) {
        modalAddBtn.addEventListener('click', () => {
            const qty = parseInt(qtyNum.textContent);
            addToCart(modalProduct.name, modalProduct.price, modalProduct.img, selectedSize, qty);
            closeModal();
        });
    }

    // ─── Testimonials Slider ────────────────────────────────────────
    const track   = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (track && prevBtn && nextBtn && track.children.length > 0) {
        let currentIndex = 0;
        const updateSlider = () => {
            if (track.children[0]) {
                const cardWidth = track.children[0].offsetWidth;
                const slideAmount = cardWidth + 30;
                track.style.transform = `translateX(${currentIndex * slideAmount}px)`;
            }
        };
        const getMax = () => {
            if (track.children[0] && track.parentElement) {
                const visible = Math.max(1, Math.floor(track.parentElement.offsetWidth / track.children[0].offsetWidth));
                return Math.max(0, track.children.length - visible);
            }
            return 0;
        };
        nextBtn.addEventListener('click', () => {
            currentIndex = currentIndex < getMax() ? currentIndex + 1 : 0;
            updateSlider();
        });
        prevBtn.addEventListener('click', () => {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : getMax();
            updateSlider();
        });
        window.addEventListener('resize', updateSlider);
    }

    // ─── Offer Countdown Timer ─────────────────────────────────────
    if (document.getElementById('offerTimer')) {
        const timerDays = document.getElementById('timerDays');
        const timerHours = document.getElementById('timerHours');
        const timerMinutes = document.getElementById('timerMinutes');
        const timerSeconds = document.getElementById('timerSeconds');
        
        if (timerDays && timerHours && timerMinutes && timerSeconds) {
            const endDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
            setInterval(() => {
                const diff = endDate - Date.now();
                if (diff <= 0) return;
                const pad = n => String(Math.floor(n)).padStart(2, '0');
                timerDays.textContent    = pad(diff / 86400000);
                timerHours.textContent   = pad((diff % 86400000) / 3600000);
                timerMinutes.textContent = pad((diff % 3600000) / 60000);
                timerSeconds.textContent = pad((diff % 60000) / 1000);
            }, 1000);
        }
    }

    // ─── Scroll Navigation ─────────────────────────────────────────
    const scrollNav = document.getElementById('scrollNav');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const scrollBottomBtn = document.getElementById('scrollBottomBtn');

    if (scrollNav && scrollTopBtn && scrollBottomBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollNav.classList.add('show');
            } else {
                scrollNav.classList.remove('show');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        scrollBottomBtn.addEventListener('click', () => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        });
    }

});

