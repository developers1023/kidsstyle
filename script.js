// Глобальные переменные
let currentPage = 1;
const itemsPerPage = 12;
let filteredProducts = [...products];
let sortType = 'default';

// Переменные для модального окна
let currentModalProduct = null;
let currentModalImageIndex = 0;

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, products:', products ? products.length : 'нет товаров');
    
    updateCartCount();
    updateWishlistCount();
    
    // Загрузка товаров на главной
    if (document.getElementById('newProducts')) {
        showNewProducts();
    }
    
    // Инициализация каталога
    if (document.querySelector('.catalog-layout')) {
        console.log('Инициализация каталога');
        initCatalog();
    }
    
    // Инициализация корзины
    if (document.querySelector('.cart-items')) {
        showCart();
    }
    
    // Инициализация избранного
    if (document.querySelector('.wishlist-items')) {
        showWishlist();
    }
    
    // Инициализация личного кабинета
    if (document.querySelector('.account-layout')) {
        initAccount();
    }
    
    // Инициализация админки
    if (document.querySelector('.admin-stats')) {
        initAdmin();
    }
    // Если мы на странице админки, инициализируем фильтры заказов
// В основном DOMContentLoaded должно быть:
    if (document.getElementById('ordersGrid')) {
        const statusFilter = document.getElementById('orderStatusFilter');
        const searchInput = document.getElementById('orderSearch');
        const prevBtn = document.querySelector('.orders-pagination .prev-page');
        const nextBtn = document.querySelector('.orders-pagination .next-page');
        
        if (statusFilter) {
            statusFilter.addEventListener('change', function() {
                currentOrdersPage = 1;
                updateOrdersDisplay(); // используем updateOrdersDisplay
            });
        }
        
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', function() {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    currentOrdersPage = 1;
                    updateOrdersDisplay(); // используем updateOrdersDisplay
                }, 300);
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', goToPrevOrdersPage);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', goToNextOrdersPage);
        }
        
        updateOrdersDisplay(); // показываем заказы
    }
    // Инициализация модального окна
    initModalCloseHandlers();
});

// ============== МОДАЛЬНОЕ ОКНО ТОВАРА ==============
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentModalProduct = product;
    currentModalImageIndex = 0;
    
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');
    
    // Сохраняем картинки для каждого цвета
    const colorImageMap = product.colorImages || {};
    
    // Определяем начальный цвет (первый в массиве colors)
    const initialColor = product.colors ? product.colors[0] : null;
    
    // Собираем картинки для начального цвета
    let images = [];
    if (initialColor && colorImageMap[initialColor]) {
        const colorData = colorImageMap[initialColor];
        if (typeof colorData === 'string') {
            images = [colorData];
        } else {
            images = [colorData.main, ...(colorData.additional || [])];
        }
    } else {
        // Если нет данных о цветах, используем основные картинки
        images = [product.image];
        if (product.hoverImage) images.push(product.hoverImage);
    }
    
    // Генерация рейтинга
    const rating = product.rating || 4.5;
    const reviewCount = product.reviewCount || Math.floor(Math.random() * 50) + 5;
    
    // Генерируем звездочки
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHtml += '<i class="far fa-star empty"></i>';
        }
    }
    
    // Генерируем миниатюры для начального цвета
    let thumbnailsHtml = '';
    images.forEach((img, index) => {
        thumbnailsHtml += `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}" data-src="${img}">
                <img src="${img}" alt="Thumbnail ${index + 1}">
            </div>
        `;
    });
    
    // Генерируем цвета
    let colorsHtml = '';
    if (product.colors && product.colors.length > 0) {
        colorsHtml = '<div class="modal-option-group"><h4>Цвет</h4><div class="modal-colors">';
        product.colors.forEach((color, index) => {
            colorsHtml += `<button class="modal-color-btn ${index === 0 ? 'active' : ''}" data-color="${color}" style="background-color: ${getColorCode(color)}"></button>`;
        });
        colorsHtml += '</div></div>';
    }
    
    // Генерируем размеры
    let sizesHtml = '';
    if (product.sizes && product.sizes.length > 0) {
        sizesHtml = '<div class="modal-option-group"><h4>Размер</h4><div class="modal-sizes">';
        product.sizes.forEach((size, index) => {
            sizesHtml += `<button class="modal-size-btn ${index === 0 ? 'active' : ''}" data-size="${size}">${size}</button>`;
        });
        sizesHtml += '</div></div>';
    }
    
    // Проверка наличия в избранном
    const isInWishlist = wishlist.some(item => item.id === product.id);
    
    modalContent.innerHTML = `
        <!-- Левая часть - слайдер -->
        <div class="modal-gallery">
            <div class="main-image-container">
                <img src="${images[0]}" alt="${product.name}" class="main-image" id="modalMainImage">
            </div>
            <div class="thumbnails" id="modalThumbnails">
                ${thumbnailsHtml}
            </div>
        </div>
        
        <!-- Правая часть - информация -->
        <div class="modal-info">
            <div class="modal-category">${product.category.toUpperCase()}</div>
            <h2 class="modal-title">${product.name}</h2>
            
            <div class="modal-rating">
                <div class="modal-stars">
                    ${starsHtml}
                </div>
                <span class="modal-reviews">${reviewCount} отзывов</span>
            </div>
            
            <div class="modal-price">
                <span class="modal-current-price">${product.price} ₽</span>
                ${product.oldPrice ? `<span class="modal-old-price">${product.oldPrice} ₽</span>` : ''}
            </div>
            
            <p class="modal-description">${product.description || 'Качественный товар для детей.'}</p>
            
            <div class="modal-options">
                ${colorsHtml}
                ${sizesHtml}
            </div>
            
            <div class="modal-quantity">
                <h4>Количество</h4>
                <div class="quantity-selector">
                    <button id="modalDecreaseQty">-</button>
                    <span id="modalQuantity">1</span>
                    <button id="modalIncreaseQty">+</button>
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="modal-add-to-cart" id="modalAddToCart">
                    <i class="fas fa-shopping-cart"></i>
                    Добавить в корзину
                </button>
                <button class="modal-wishlist-btn ${isInWishlist ? 'active' : ''}" id="modalWishlistBtn">
                    <i class="fas fa-heart"></i>
                    ${isInWishlist ? 'В избранном' : 'В избранное'}
                </button>
            </div>
            
            <div class="modal-stock ${product.stock < 5 ? 'low-stock' : ''}">
                <i class="fas ${product.stock > 0 ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                ${product.stock > 0 ? `В наличии: ${product.stock} шт.` : 'Нет в наличии'}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Инициализация обработчиков модального окна
    initModalHandlers(product, colorImageMap);
}

function initModalHandlers(product, colorImageMap) {
    // Текущий выбранный цвет
    let selectedColor = product.colors ? product.colors[0] : null;
    
    // Функция для обновления картинок при смене цвета
    function updateImagesForColor(color) {
        if (!color || !colorImageMap[color]) return;
        
        const colorData = colorImageMap[color];
        let newImages = [];
        
        // Получаем картинки для выбранного цвета
        if (typeof colorData === 'string') {
            newImages = [colorData];
        } else {
            newImages = [colorData.main, ...(colorData.additional || [])];
        }
        
        // Обновляем главную картинку
        document.getElementById('modalMainImage').src = newImages[0];
        
        // Обновляем миниатюры
        const thumbnailsContainer = document.getElementById('modalThumbnails');
        thumbnailsContainer.innerHTML = '';
        
        newImages.forEach((img, index) => {
            thumbnailsContainer.innerHTML += `
                <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}" data-src="${img}">
                    <img src="${img}" alt="Thumbnail ${index + 1}">
                </div>
            `;
        });
        
        // Переназначаем обработчики для новых миниатюр
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                document.getElementById('modalMainImage').src = newImages[index];
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        currentModalImageIndex = 0;
    }
    
    // Обработчики для миниатюр (для начальной загрузки)
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            document.getElementById('modalMainImage').src = this.dataset.src;
            
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentModalImageIndex = index;
        });
    });
    
    // Количество
    const qtySpan = document.getElementById('modalQuantity');
    let quantity = 1;
    
    document.getElementById('modalDecreaseQty').onclick = () => {
        if (quantity > 1) {
            quantity--;
            qtySpan.textContent = quantity;
        }
    };
    
    document.getElementById('modalIncreaseQty').onclick = () => {
        if (quantity < product.stock) {
            quantity++;
            qtySpan.textContent = quantity;
        } else {
            showNotification('Больше нет в наличии');
        }
    };
    
    // Цвета - при клике меняются все картинки
    document.querySelectorAll('.modal-color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal-color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedColor = this.dataset.color;
            
            // Обновляем все картинки для выбранного цвета
            updateImagesForColor(selectedColor);
        });
    });
    
    // Размеры
    let selectedSize = product.sizes ? product.sizes[0] : null;
    document.querySelectorAll('.modal-size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal-size-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedSize = this.dataset.size;
        });
    });
    
    // Добавление в корзину
    document.getElementById('modalAddToCart').onclick = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product.id, selectedColor, selectedSize);
        }
        showNotification(`Товар добавлен в корзину (${quantity} шт.)`);
        closeProductModal();
    };
    
    // Избранное
    const wishlistBtn = document.getElementById('modalWishlistBtn');
    wishlistBtn.onclick = () => {
        toggleWishlist(product.id, selectedColor, selectedSize);
        
        const isActive = wishlistBtn.classList.contains('active');
        if (isActive) {
            wishlistBtn.classList.remove('active');
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i> В избранное';
        } else {
            wishlistBtn.classList.add('active');
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i> В избранном';
        }
        
        showNotification(isActive ? 'Товар удален из избранного' : 'Товар добавлен в избранное');
    };
}

function initModalCloseHandlers() {
    const closeBtn = document.getElementById('closeModalBtn');
    const modal = document.getElementById('productModal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProductModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }
    
    // Обработчик для клавиши Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('productModal');
            if (modal && modal.classList.contains('active')) {
                closeProductModal();
            }
        }
    });
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        currentModalProduct = null;
    }
}

// ============== ТОВАРЫ ==============
function createProductCard(product) {
    try {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const isInWishlist = wishlist.some(item => item.id === product.id);
        
        // Генерация рейтинга
        const rating = product.rating || 4.5;
        const reviewCount = product.reviewCount || Math.floor(Math.random() * 50) + 5;
        
        // Генерируем звездочки
        let starsHtml = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                starsHtml += '<i class="fas fa-star filled"></i>';
            } else if (i === fullStars && hasHalfStar) {
                starsHtml += '<i class="fas fa-star-half-alt filled"></i>';
            } else {
                starsHtml += '<i class="far fa-star empty"></i>';
            }
        }
        
        // Генерируем кнопки цветов
        let colorsHtml = '';
        if (product.colors && product.colors.length > 0) {
            colorsHtml = '<div class="colors">';
            product.colors.forEach((color, index) => {
                colorsHtml += `<button class="color-btn ${index === 0 ? 'active' : ''}" data-color="${color}" style="background-color: ${getColorCode(color)}"></button>`;
            });
            colorsHtml += '</div>';
        }
        
        // Генерируем кнопки размеров
        let sizesHtml = '';
        if (product.sizes && product.sizes.length > 0) {
            sizesHtml = '<div class="sizes">';
            product.sizes.forEach((size, index) => {
                sizesHtml += `<button class="size-btn ${index === 0 ? 'active' : ''}" data-size="${size}">${size}</button>`;
            });
            sizesHtml += '</div>';
        }
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="main-image" loading="lazy">
                <img src="${product.hoverImage || product.image}" alt="${product.name}" class="hover-image" loading="lazy">
                <button class="quick-view-btn" data-id="${product.id}" title="Быстрый просмотр">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" data-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${starsHtml}
                    </div>
                    <span class="rating-count">${reviewCount} отзывов</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${product.price} ₽</span>
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ₽</span>` : ''}
                </div>
                <div class="product-options">
                    ${colorsHtml}
                    ${sizesHtml}
                </div>
                <button class="btn add-to-cart" data-id="${product.id}">В корзину</button>
            </div>
        `;
        
        // Обработчик для быстрого просмотра
        const quickViewBtn = card.querySelector('.quick-view-btn');
        quickViewBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            openProductModal(product.id);
        });
        
        // Обработчик для избранного
        const wishlistBtn = card.querySelector('.wishlist-btn');
        wishlistBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            const color = card.querySelector('.color-btn.active')?.dataset.color || (product.colors ? product.colors[0] : null);
            const size = card.querySelector('.size-btn.active')?.dataset.size || (product.sizes ? product.sizes[0] : null);
            
            toggleWishlist(productId, color, size);
            this.classList.toggle('active');
            
            const message = this.classList.contains('active') 
                ? 'Товар добавлен в избранное' 
                : 'Товар удален из избранного';
            showNotification(message);
        });
        
        // Обработчики для выбора цвета смены картинки
// Обработчики для выбора цвета смены картинки
    if (product.colors && product.colors.length > 0 && product.colorImages) {
        card.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Убираем активный класс у всех кнопок цвета
                this.parentElement.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Меняем картинку на соответствующую цвету
                const selectedColor = this.dataset.color;
                const mainImage = card.querySelector('.main-image');
                const hoverImage = card.querySelector('.hover-image');
                
                // Получаем данные для выбранного цвета
                const colorData = product.colorImages[selectedColor];
                
                if (colorData) {
                    if (typeof colorData === 'string') {
                        mainImage.src = colorData;
                        hoverImage.src = colorData;
                    } else {
                        mainImage.src = colorData.main || product.image;
                        // Используем hover если есть, иначе первую дополнительную, иначе main
                        hoverImage.src = colorData.hover || (colorData.additional && colorData.additional[0]) || colorData.main || product.hoverImage;
                    }
                }
            });
        });
    } else if (product.colors && product.colors.length > 0) {
        // Если нет colorImages, просто переключаем активный класс
        card.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                this.parentElement.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
        
        // Обработчики для выбора размера
        if (product.sizes && product.sizes.length > 0) {
            card.querySelectorAll('.size-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    this.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }
        
        // Обработчик для добавления в корзину
        const addBtn = card.querySelector('.add-to-cart');
        addBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            const color = card.querySelector('.color-btn.active')?.dataset.color || (product.colors ? product.colors[0] : null);
            const size = card.querySelector('.size-btn.active')?.dataset.size || (product.sizes ? product.sizes[0] : null);
            
            addToCart(productId, color, size);
            showNotification('Товар добавлен в корзину');
        });
        
        return card;
    } catch (error) {
        console.error('Ошибка при создании карточки товара:', error);
        return document.createElement('div');
    }
}

function getColorCode(color) {
    const colors = {
        'Синий': '#3498db',
        'Темно-синий': '#1a3b5d',  // Добавьте эту строку
        'Красный': '#e74c3c',
        'Зеленый': '#2ecc71',
        'Черный': '#0e1012',
        'Белый': '#ecf0f1',
        'Розовый': '#ff9ff3',
        'Коричневый': '#834c24',
        'Серый': '#95a5a6',
        'Желтый': '#f1c40f',
        'Фиолетовый': '#9b59b6',
        'Голубой': '#87CEEB',
        'Бежевый': '#F5DEB3',
        'Хаки': '#7d6b4a'  // Если есть
    };
    return colors[color] || '#D4B8A0';
}

// ============== КОРЗИНА ==============
function addToCart(productId, color, size) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Получаем правильную картинку для выбранного цвета
    let productImage = product.image;
    if (color && product.colorImages && product.colorImages[color]) {
        const colorData = product.colorImages[color];
        if (typeof colorData === 'string') {
            productImage = colorData;
        } else {
            productImage = colorData.main || product.image;
        }
    }
    
    const existingItem = cart.find(item => 
        item.id === productId && 
        item.color === color && 
        item.size === size
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            color: color,
            size: size,
            quantity: 1,
            image: productImage // Сохраняем картинку для этого цвета
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    if (document.querySelector('.cart-items')) {
        showCart();
    }
}

function removeFromCart(productId, color, size) {
    cart = cart.filter(item => 
        !(item.id === productId && item.color === color && item.size === size)
    );
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    if (document.querySelector('.cart-items')) {
        showCart();
    }
}

function updateCartQuantity(productId, color, size, change) {
    const item = cart.find(item => 
        item.id === productId && 
        item.color === color && 
        item.size === size
    );
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, color, size);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            if (document.querySelector('.cart-items')) {
                showCart();
            }
        }
    }
    
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    }
}

function showCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Корзина пуста</h3>
                <a href="catalog.html" class="btn">Перейти в каталог</a>
            </div>
        `;
        return;
    }
    
    if (cartSummary) cartSummary.classList.remove('hidden');
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;
        
        // Используем сохраненную картинку для этого цвета или основную
        const itemImage = item.image || product.image;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${itemImage}" alt="${product.name}">
            </div>
            <div class="cart-item-info">
                <h3 class="cart-item-title">${product.name}</h3>
                <div class="cart-item-price">${product.price} ₽</div>
                <div class="cart-item-details">
                    ${item.color ? `Цвет: ${item.color}<br>` : ''}
                    ${item.size ? `Размер: ${item.size}` : ''}
                    ${!item.color && !item.size ? 'Стандарт' : ''}
                </div>
                <div class="quantity-control">
                    <button class="quantity-btn" data-id="${product.id}" data-color="${item.color || ''}" data-size="${item.size || ''}" data-change="-1">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-id="${product.id}" data-color="${item.color || ''}" data-size="${item.size || ''}" data-change="1">+</button>
                    <button class="remove-item" data-id="${product.id}" data-color="${item.color || ''}" data-size="${item.size || ''}">
                        <i class="fas fa-trash"></i> Удалить
                    </button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Обработчики
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const color = this.dataset.color === '' ? null : this.dataset.color;
            const size = this.dataset.size === '' ? null : this.dataset.size;
            const change = parseInt(this.dataset.change);
            updateCartQuantity(id, color, size, change);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const color = this.dataset.color === '' ? null : this.dataset.color;
            const size = this.dataset.size === '' ? null : this.dataset.size;
            removeFromCart(id, color, size);
        });
    });
    
    // Обновляем итоги
    document.getElementById('subtotal').textContent = subtotal + ' ₽';
    document.getElementById('delivery').textContent = subtotal > 3000 ? '0 ₽' : '300 ₽';
    document.getElementById('total').textContent = (subtotal + (subtotal > 3000 ? 0 : 300)) + ' ₽';
    
    // Кнопка оформления
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = function() {
            if (!currentUser) {
                showNotification('Войдите в аккаунт');
                window.location.href = 'account.html';
                return;
            }
            
            const order = {
                id: Date.now(),
                date: new Date().toLocaleDateString('ru-RU'),
                items: [...cart],
                total: subtotal + (subtotal > 3000 ? 0 : 300),
                status: 'Новый'
            };
            
            orders.push(order);
            localStorage.setItem('orders', JSON.stringify(orders));
            
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            
            showCart();
            updateCartCount();
            showNotification('Заказ оформлен!');
        };
    }
    
    // Кнопка очистки
    const clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
        clearBtn.onclick = function() {
            if (confirm('Очистить корзину?')) {
                cart = [];
                localStorage.setItem('cart', JSON.stringify(cart));
                showCart();
                updateCartCount();
            }
        };
    }
}

// ============== ИЗБРАННОЕ ==============
function toggleWishlist(productId, color, size) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Получаем правильную картинку для выбранного цвета
    let productImage = product.image;
    if (color && product.colorImages && product.colorImages[color]) {
        const colorData = product.colorImages[color];
        if (typeof colorData === 'string') {
            productImage = colorData;
        } else {
            productImage = colorData.main || product.image;
        }
    }
    
    const index = wishlist.findIndex(item => 
        item.id === productId && 
        item.color === color && 
        item.size === size
    );
    
    if (index === -1) {
        wishlist.push({ 
            id: productId, 
            color: color, 
            size: size,
            image: productImage // Сохраняем картинку для этого цвета
        });
    } else {
        wishlist.splice(index, 1);
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    
    if (document.querySelector('.wishlist-items')) {
        showWishlist();
    }
}

function removeFromWishlist(productId, color, size) {
    wishlist = wishlist.filter(item => 
        !(item.id === productId && item.color === color && item.size === size)
    );
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    
    if (document.querySelector('.wishlist-items')) {
        showWishlist();
    }
}

function updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}
function showWishlist() {
    const container = document.getElementById('wishlistItems');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart"></i>
                <h3>В избранном пока ничего нет</h3>
                <a href="catalog.html" class="btn">Перейти в каталог</a>
            </div>
        `;
        return;
    }
    
    wishlist.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        // Используем сохраненную картинку для этого цвета или основную
        const itemImage = item.image || product.image;
        
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'wishlist-item';
        wishlistItem.innerHTML = `
            <div class="product-image">
                <img src="${itemImage}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price} ₽</div>
                <div style="margin-bottom: 15px; color: #666;">
                    ${item.color ? `Цвет: ${item.color}<br>` : ''}
                    ${item.size ? `Размер: ${item.size}` : ''}
                    ${!item.color && !item.size ? 'Стандарт' : ''}
                </div>
                <div class="product-actions">
                    <button class="btn add-to-cart" data-id="${product.id}" data-color="${item.color || ''}" data-size="${item.size || ''}">В корзину</button>
                    <button class="btn btn-outline remove" data-id="${product.id}" data-color="${item.color || ''}" data-size="${item.size || ''}">Удалить</button>
                </div>
            </div>
        `;
        
        container.appendChild(wishlistItem);
    });
    
    // Обработчики
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const color = this.dataset.color === '' ? null : this.dataset.color;
            const size = this.dataset.size === '' ? null : this.dataset.size;
            addToCart(id, color, size);
            showNotification('Товар добавлен в корзину');
        });
    });
    
    document.querySelectorAll('.remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const color = this.dataset.color === '' ? null : this.dataset.color;
            const size = this.dataset.size === '' ? null : this.dataset.size;
            removeFromWishlist(id, color, size);
            showNotification('Товар удален из избранного');
        });
    });
    
    // Кнопки
    const clearBtn = document.getElementById('clearWishlistBtn');
    if (clearBtn) {
        clearBtn.onclick = function() {
            if (confirm('Очистить избранное?')) {
                wishlist = [];
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                showWishlist();
                updateWishlistCount();
            }
        };
    }
    
    const addAllBtn = document.getElementById('addAllToCartBtn');
    if (addAllBtn) {
        addAllBtn.onclick = function() {
            wishlist.forEach(item => {
                addToCart(item.id, item.color, item.size);
            });
            showNotification('Все товары добавлены в корзину');
        };
    }
}

// ============== НОВИНКИ ==============
function showNewProducts() {
    const container = document.getElementById('newProducts');
    if (!container) return;
    
    const newProducts = products.slice(0, 8);
    container.innerHTML = '';
    
    newProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}
// ============== КАТАЛОГ ==============
function initCatalog() {
    // Получаем параметры из URL
    const urlParams = getUrlParams();
    
    // Применяем фильтр по полу, если он есть в URL
    if (urlParams.gender) {
        // Отмечаем соответствующий чекбокс
        const genderCheckbox = document.querySelector(`.gender-filter[value="${urlParams.gender}"]`);
        if (genderCheckbox) {
            genderCheckbox.checked = true;
        }
        
        // Сразу фильтруем товары
        filteredProducts = products.filter(product => product.gender === urlParams.gender);
    } else {
        filteredProducts = [...products];
    }
    
    showCatalogProducts();
    setupFilters();
    setupSort();
    setupPagination();
    
    // Ценовой диапазон
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', function() {
            document.getElementById('priceValue').textContent = this.value + ' ₽';
        });
    }
}

function showCatalogProducts() {
    const container = document.getElementById('catalogProducts');
    if (!container) return;
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const productsToShow = filteredProducts.slice(start, end);
    
    container.innerHTML = '';
    
    if (productsToShow.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 50px;">Товары не найдены</div>';
        return;
    }
    
    productsToShow.forEach(product => {
        container.appendChild(createProductCard(product));
    });
    
    document.getElementById('productsCount').textContent = filteredProducts.length;
    updatePagination();
}

function setupFilters() {
    const applyBtn = document.getElementById('applyFilters');
    const resetBtn = document.getElementById('resetFilters');
    
    if (applyBtn) {
        applyBtn.addEventListener('click', function() {
            applyFilters();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            resetFilters();
        });
    }
}

function applyFilters() {
    const categories = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);
    const ages = Array.from(document.querySelectorAll('.age-filter:checked')).map(cb => cb.value);
    const genders = Array.from(document.querySelectorAll('.gender-filter:checked')).map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 5000);
    
    filteredProducts = products.filter(product => {
        if (categories.length && !categories.includes(product.category)) return false;
        if (ages.length && !ages.includes(product.age)) return false;
        if (genders.length && !genders.includes(product.gender)) return false;
        if (product.price > maxPrice) return false;
        return true;
    });
    
    sortProducts();
    currentPage = 1;
    showCatalogProducts();
}

function applyFilters() {
    const categories = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);
    const ages = Array.from(document.querySelectorAll('.age-filter:checked')).map(cb => cb.value);
    const genders = Array.from(document.querySelectorAll('.gender-filter:checked')).map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 5000);
    
    filteredProducts = products.filter(product => {
        if (categories.length && !categories.includes(product.category)) return false;
        if (ages.length && !ages.includes(product.age)) return false;
        if (genders.length && !genders.includes(product.gender)) return false;
        if (product.price > maxPrice) return false;
        return true;
    });
    
    sortProducts();
    currentPage = 1;
    showCatalogProducts();
}

function setupSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortType = this.value;
            sortProducts();
            showCatalogProducts();
        });
    }
}

function sortProducts() {
    switch(sortType) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
}

function setupPagination() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                showCatalogProducts();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                showCatalogProducts();
            }
        });
    }
}

// ============== ОБНОВЛЕНИЕ ПАГИНАЦИИ ==============
function updatePagination() {
    const pageNumbers = document.getElementById('pageNumbers');
    const firstBtn = document.getElementById('firstPage');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const lastBtn = document.getElementById('lastPage');
    
    if (!pageNumbers) return;
    
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    
    // Очищаем контейнер с номерами страниц
    pageNumbers.innerHTML = '';
    
    if (totalPages <= 1) {
        // Если только одна страница, скрываем все кнопки
        if (firstBtn) firstBtn.style.display = 'none';
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (lastBtn) lastBtn.style.display = 'none';
        return;
    }
    
    // Показываем кнопки
    if (firstBtn) firstBtn.style.display = 'flex';
    if (prevBtn) prevBtn.style.display = 'flex';
    if (nextBtn) nextBtn.style.display = 'flex';
    if (lastBtn) lastBtn.style.display = 'flex';
    
    // Создаем кнопки для номеров страниц
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', function() {
            currentPage = i;
            showCatalogProducts();
        });
        pageNumbers.appendChild(pageBtn);
    }
    
    // Обновляем состояние кнопок
    if (firstBtn) {
        firstBtn.disabled = currentPage === 1;
        firstBtn.style.opacity = currentPage === 1 ? '0.5' : '1';
        firstBtn.style.cursor = currentPage === 1 ? 'not-allowed' : 'pointer';
    }
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
        prevBtn.style.opacity = currentPage === 1 ? '0.5' : '1';
        prevBtn.style.cursor = currentPage === 1 ? 'not-allowed' : 'pointer';
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.style.opacity = currentPage === totalPages ? '0.5' : '1';
        nextBtn.style.cursor = currentPage === totalPages ? 'not-allowed' : 'pointer';
    }
    
    if (lastBtn) {
        lastBtn.disabled = currentPage === totalPages;
        lastBtn.style.opacity = currentPage === totalPages ? '0.5' : '1';
        lastBtn.style.cursor = currentPage === totalPages ? 'not-allowed' : 'pointer';
    }
}
// ============== ПАГИНАЦИЯ С ДВОЙНЫМИ СТРЕЛКАМИ ==============
function setupPagination() {
    const firstBtn = document.getElementById('firstPage');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const lastBtn = document.getElementById('lastPage');
    
    if (firstBtn) {
        firstBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage = 1;
                showCatalogProducts();
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                showCatalogProducts();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                showCatalogProducts();
            }
        });
    }
    
    if (lastBtn) {
        lastBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage = totalPages;
                showCatalogProducts();
            }
        });
    }
}

// ============== ЛИЧНЫЙ КАБИНЕТ ==============
function initAccount() {
    updateUserInfo();
    
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if (email && password) {
                currentUser = {
                    id: 1,
                    name: email.split('@')[0],
                    email: email,
                    phone: '+7 (999) 123-45-67'
                };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                updateUserInfo();
                showNotification('Вход выполнен');
            }
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            const email = document.getElementById('loginEmail').value;
            showNotification('Регистрация временно недоступна');
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateUserInfo();
            showNotification('Выход выполнен');
        });
    }
    
    // Переключение вкладок
    document.querySelectorAll('.account-nav button').forEach(btn => {
        if (!btn.classList.contains('logout')) {
            btn.addEventListener('click', function() {
                const tabName = this.textContent.trim().toLowerCase();
                showTab(tabName);
            });
        }
    });
}

function updateUserInfo() {
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const loginForm = document.getElementById('loginForm');
    const profileInfo = document.getElementById('profileInfo');
    
    if (currentUser) {
        if (userName) userName.textContent = currentUser.name;
        if (userEmail) userEmail.textContent = currentUser.email;
        if (loginForm) loginForm.classList.add('hidden');
        if (profileInfo) {
            profileInfo.classList.remove('hidden');
            document.getElementById('profileName').textContent = currentUser.name;
            document.getElementById('profileEmail').textContent = currentUser.email;
            document.getElementById('profilePhone').textContent = currentUser.phone || 'Не указан';
        }
    } else {
        if (userName) userName.textContent = 'Гость';
        if (userEmail) userEmail.textContent = 'Войдите в аккаунт';
        if (loginForm) loginForm.classList.remove('hidden');
        if (profileInfo) profileInfo.classList.add('hidden');
    }
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.account-nav button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const tabId = tabName === 'профиль' ? 'profileTab' : 
                  tabName === 'заказы' ? 'ordersTab' : 'settingsTab';
    
    document.getElementById(tabId).classList.add('active');
    
    // Подсветка активной кнопки
    document.querySelectorAll('.account-nav button').forEach(btn => {
        if (btn.textContent.trim().toLowerCase() === tabName) {
            btn.classList.add('active');
        }
    });
}

// ============== АДМИНКА ==============
function initAdmin() {
    updateAdminStats();
    showAdminProducts();
    
    const addBtn = document.getElementById('addProductBtn');
    if (addBtn) {
        addBtn.addEventListener('click', function() {
            clearForm();
            document.getElementById('addProductForm').classList.remove('hidden');
        });
    }
    
    const cancelBtn = document.getElementById('cancelProductBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            document.getElementById('addProductForm').classList.add('hidden');
            clearForm();
        });
    }
    
    const saveBtn = document.getElementById('saveProductBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            saveProduct();
        });
    }
}

function updateAdminStats() {
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalWishlist').textContent = wishlist.length;
    document.getElementById('totalCart').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('totalUsers').textContent = currentUser ? 1 : 0;
}

function showAdminProducts() {
    const tbody = document.getElementById('adminProductsTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Сортируем по id для удобства
    const sortedProducts = [...products].sort((a, b) => a.id - b.id);
    
    sortedProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price} ₽</td>
            <td>${product.stock}</td>
            <td class="table-actions">
                <button class="btn-outline edit-product" data-id="${product.id}" title="Редактировать">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-outline delete-product" data-id="${product.id}" title="Удалить">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Добавляем обработчики для кнопок
    document.querySelectorAll('.edit-product').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            editProduct(id);
        });
    });
    
    document.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            deleteProduct(id);
        });
    });
}

function clearForm() {
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = 'одежда';
    document.getElementById('productPrice').value = '';
    document.getElementById('productStock').value = '';
    document.getElementById('productAge').value = '0-3';
    document.getElementById('productGender').value = 'мальчик';
    document.getElementById('productColors').value = '';
    document.getElementById('productSizes').value = '';
    document.getElementById('productImage').value = '';
    document.getElementById('productHoverImage').value = '';
    document.getElementById('productDescription').value = '';
    
    // Меняем текст кнопки обратно
    const saveBtn = document.getElementById('saveProductBtn');
    saveBtn.textContent = 'Сохранить';
    saveBtn.removeAttribute('data-edit-id');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    // Заполняем форму данными товара
    document.getElementById('productName').value = product.name || '';
    document.getElementById('productCategory').value = product.category || 'одежда';
    document.getElementById('productPrice').value = product.price || '';
    document.getElementById('productStock').value = product.stock || '';
    document.getElementById('productAge').value = product.age || '0-3';
    document.getElementById('productGender').value = product.gender || 'мальчик';
    document.getElementById('productColors').value = product.colors ? product.colors.join(', ') : '';
    document.getElementById('productSizes').value = product.sizes ? product.sizes.join(', ') : '';
    document.getElementById('productImage').value = product.image || '';
    document.getElementById('productHoverImage').value = product.hoverImage || '';
    document.getElementById('productDescription').value = product.description || '';
    
    // Показываем форму
    document.getElementById('addProductForm').classList.remove('hidden');
    
    // Меняем кнопку на "Обновить" и сохраняем id редактируемого товара
    const saveBtn = document.getElementById('saveProductBtn');
    saveBtn.textContent = 'Обновить';
    saveBtn.setAttribute('data-edit-id', id);
    
    showNotification('Редактирование товара #' + id);
}

function deleteProduct(id) {
    if (confirm('Вы уверены, что хотите удалить товар?')) {
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products.splice(index, 1);
            showAdminProducts();
            updateAdminStats();
            showNotification('Товар удален');
        }
    }
}

function saveProduct() {
    // Получаем данные из формы
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const age = document.getElementById('productAge').value;
    const gender = document.getElementById('productGender').value;
    const colors = document.getElementById('productColors').value.split(',').map(c => c.trim()).filter(c => c);
    const sizes = document.getElementById('productSizes').value.split(',').map(s => s.trim()).filter(s => s);
    const image = document.getElementById('productImage').value;
    const hoverImage = document.getElementById('productHoverImage').value;
    const description = document.getElementById('productDescription').value;
    
    // Проверка обязательных полей
    if (!name || !price || !stock) {
        showNotification('Заполните обязательные поля', 'error');
        return;
    }
    
    const saveBtn = document.getElementById('saveProductBtn');
    const editId = saveBtn.getAttribute('data-edit-id');
    
    if (editId) {
        // РЕДАКТИРОВАНИЕ существующего товара
        const index = products.findIndex(p => p.id == editId);
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name: name,
                category: category,
                price: price,
                stock: stock,
                age: age,
                gender: gender,
                colors: colors.length > 0 ? colors : undefined,
                sizes: sizes.length > 0 ? sizes : undefined,
                image: image || products[index].image,
                hoverImage: hoverImage || products[index].hoverImage,
                description: description || products[index].description
            };
            showNotification('Товар обновлен');
        }
    } else {
        // СОЗДАНИЕ нового товара
        const newId = Math.max(...products.map(p => p.id), 0) + 1;
        
        const newProduct = {
            id: newId,
            name: name,
            category: category,
            price: price,
            stock: stock,
            age: age,
            gender: gender,
            description: description || 'Новый товар',
            image: image || 'https://via.placeholder.com/300',
            hoverImage: hoverImage || image || 'https://via.placeholder.com/300',
            rating: 5.0,
            reviewCount: 0
        };
        
        if (colors.length > 0) newProduct.colors = colors;
        if (sizes.length > 0) newProduct.sizes = sizes;
        
        products.push(newProduct);
        showNotification('Товар добавлен');
    }
    
    // Обновляем таблицу и статистику
    showAdminProducts();
    updateAdminStats();
    
    // Скрываем форму и очищаем
    document.getElementById('addProductForm').classList.add('hidden');
    clearForm();
}

// ============== УВЕДОМЛЕНИЯ ==============
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#D4B8A0' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 30px;
        box-shadow: 0 10px 30px rgba(212, 184, 160, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-size: 14px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем анимации если их нет
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}
// ========== БУРГЕР-МЕНЮ (упрощенная версия) ==========
document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burgerMenu');
    const navbar = document.getElementById('navbar');
    
    if (burgerMenu && navbar) {
        // Открытие/закрытие меню
        burgerMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navbar.classList.toggle('active');
            
            // Блокируем прокрутку страницы при открытом меню
            if (navbar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
        
        // Закрытие по клику на ссылку в меню
        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                navbar.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
        
        // Закрытие при клике вне меню
        document.addEventListener('click', function(e) {
            if (navbar.classList.contains('active') && 
                !navbar.contains(e.target) && 
                !burgerMenu.contains(e.target)) {
                burgerMenu.classList.remove('active');
                navbar.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
        
        // Закрытие при изменении размера окна
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                burgerMenu.classList.remove('active');
                navbar.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    } else {
        console.log('Бургер-меню или навбар не найдены');
    }
});
// ============== ПОЛУЧЕНИЕ ПАРАМЕТРОВ ИЗ URL ==============
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        gender: params.get('gender'),
        category: params.get('category'),
        age: params.get('age')
    };
}
// ============== ФИЛЬТРЫ И ПАГИНАЦИЯ ДЛЯ ЗАКАЗОВ ==============
let currentOrdersPage = 1;
const ordersPerPage = 6; // Количество заказов на странице
let filteredOrders = []; // Массив отфильтрованных заказов

// Функция для получения всех заказов из DOM
function getAllOrders() {
    const ordersGrid = document.getElementById('ordersGrid');
    if (!ordersGrid) return [];
    return Array.from(ordersGrid.querySelectorAll('.order-card'));
}

function filterOrdersByStatus(status) {
    const orders = getAllOrders();
    
    if (status === 'all') {
        return orders;
    }
    
    return orders.filter(order => {
        const statusElement = order.querySelector('.order-status');
        if (!statusElement) return false;
        
        const statusClass = statusElement.className;
        
        if (status === 'new' && statusClass.includes('status-new')) return true;
        if (status === 'processing' && statusClass.includes('status-processing')) return true;
        if (status === 'shipped' && statusClass.includes('status-shipped')) return true;
        if (status === 'delivered' && statusClass.includes('status-delivered')) return true;
        
        return false;
    });
}

// Функция для поиска заказов по тексту
function searchOrders(searchText) {
    const orders = getAllOrders();
    
    if (!searchText.trim()) {
        return orders;
    }
    
    const searchLower = searchText.toLowerCase();
    
    return orders.filter(order => {
        const orderId = order.querySelector('.order-id')?.textContent.toLowerCase() || '';
        const customerName = order.querySelector('.customer-info h4')?.textContent.toLowerCase() || '';
        const customerEmail = order.querySelector('.customer-info p')?.textContent.toLowerCase() || '';
        const items = Array.from(order.querySelectorAll('.item-preview-name')).map(el => el.textContent.toLowerCase()).join(' ');
        
        return orderId.includes(searchLower) || 
               customerName.includes(searchLower) || 
               customerEmail.includes(searchLower) || 
               items.includes(searchLower);
    });
}

// Функция для обновления отображения заказов с учетом фильтров и пагинации
function updateOrdersDisplay() {
    const statusFilter = document.getElementById('orderStatusFilter')?.value || 'all';
    const searchText = document.getElementById('orderSearch')?.value || '';
    
    // Получаем все заказы
    let orders = getAllOrders();
    
    // Применяем фильтр по статусу
    orders = filterOrdersByStatus(statusFilter);
    
    // Применяем поиск
    orders = searchOrders(searchText);
    
    // Сохраняем отфильтрованные заказы
    filteredOrders = orders;
    
    // Скрываем ВСЕ заказы
    const allOrders = getAllOrders();
    allOrders.forEach(order => {
        order.style.display = 'none';
    });
    
    // Сбрасываем на первую страницу
    currentOrdersPage = 1;
    
    // Обновляем пагинацию и показываем отфильтрованные заказы
    updateFilteredOrdersDisplay();
}

// Функция для отображения отфильтрованных заказов с пагинацией
function updateFilteredOrdersDisplay() {
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    
    // Скрываем все отфильтрованные заказы
    filteredOrders.forEach(order => {
        order.style.display = 'none';
    });
    
    // Показываем только заказы для текущей страницы
    const start = (currentOrdersPage - 1) * ordersPerPage;
    const end = start + ordersPerPage;
    
    for (let i = start; i < end && i < filteredOrders.length; i++) {
        filteredOrders[i].style.display = 'block';
    }
    
    // Обновляем кнопки пагинации
    updateFilteredPaginationButtons(totalPages);
    
    // Показываем сообщение, если ничего не найдено
    const ordersGrid = document.getElementById('ordersGrid');
    let noResultsMessage = document.getElementById('noOrdersMessage');
    
    if (filteredOrders.length === 0) {
        if (!noResultsMessage) {
            const message = document.createElement('div');
            message.id = 'noOrdersMessage';
            message.className = 'empty-orders';
            message.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>Заказы не найдены</h3>
                <p>Попробуйте изменить параметры фильтрации</p>
            `;
            ordersGrid.appendChild(message);
        }
    } else {
        if (noResultsMessage) {
            noResultsMessage.remove();
        }
    }
}

// Функция для обновления кнопок пагинации с учетом фильтров
function updateFilteredPaginationButtons(totalPages) {
    const pageNumbersContainer = document.querySelector('.orders-pagination .page-numbers');
    const prevBtn = document.querySelector('.orders-pagination .prev-page');
    const nextBtn = document.querySelector('.orders-pagination .next-page');
    
    if (!pageNumbersContainer) return;
    
    pageNumbersContainer.innerHTML = '';
    
    if (totalPages === 0 || filteredOrders.length === 0) {
        return;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        const pageSpan = document.createElement('span');
        pageSpan.className = `page-number ${i === currentOrdersPage ? 'active' : ''}`;
        pageSpan.textContent = i;
        pageSpan.addEventListener('click', function() {
            currentOrdersPage = i;
            updateFilteredOrdersDisplay();
        });
        pageNumbersContainer.appendChild(pageSpan);
    }
    
    if (prevBtn) {
        prevBtn.disabled = currentOrdersPage === 1;
        prevBtn.style.opacity = currentOrdersPage === 1 ? '0.5' : '1';
        prevBtn.style.cursor = currentOrdersPage === 1 ? 'not-allowed' : 'pointer';
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentOrdersPage === totalPages;
        nextBtn.style.opacity = currentOrdersPage === totalPages ? '0.5' : '1';
        nextBtn.style.cursor = currentOrdersPage === totalPages ? 'not-allowed' : 'pointer';
    }
}
// Функции для навигации
function goToPrevOrdersPage() {
    if (currentOrdersPage > 1) {
        currentOrdersPage--;
        updateFilteredOrdersDisplay();
    }
}

function goToNextOrdersPage() {
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    if (currentOrdersPage < totalPages) {
        currentOrdersPage++;
        updateFilteredOrdersDisplay();
    }
}// ============== ПРОСТЕЙШИЕ ФИЛЬТРЫ ДЛЯ ТЕСТА ==============
console.log('Скрипт фильтров загружен');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, ищем фильтры...');
    
    const statusFilter = document.getElementById('orderStatusFilter');
    const searchInput = document.getElementById('orderSearch');
    const orderCards = document.querySelectorAll('.order-card');
    
    console.log('Статус фильтр найден:', statusFilter);
    console.log('Поиск найден:', searchInput);
    console.log('Карточек заказов найдено:', orderCards.length);
    
    // Если нет фильтров или карточек - выходим
    if (!statusFilter || orderCards.length === 0) {
        console.log('Фильтры или карточки не найдены');
        return;
    }
    
    // Простейший фильтр по статусу
    statusFilter.addEventListener('change', function() {
        const selectedStatus = this.value;
        console.log('Выбран статус:', selectedStatus);
        
        orderCards.forEach((card, index) => {
            const statusElement = card.querySelector('.order-status');
            const statusClass = statusElement ? statusElement.className : '';
            
            console.log(`Карточка ${index + 1}:`, statusClass);
            
            if (selectedStatus === 'all') {
                card.style.display = 'block';
            } else if (selectedStatus === 'new' && statusClass.includes('status-new')) {
                card.style.display = 'block';
            } else if (selectedStatus === 'processing' && statusClass.includes('status-processing')) {
                card.style.display = 'block';
            } else if (selectedStatus === 'shipped' && statusClass.includes('status-shipped')) {
                card.style.display = 'block';
            } else if (selectedStatus === 'delivered' && statusClass.includes('status-delivered')) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
    
    // Простейший поиск
    searchInput.addEventListener('input', function() {
        const searchText = this.value.toLowerCase();
        console.log('Поиск:', searchText);
        
        orderCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            if (cardText.includes(searchText) || searchText === '') {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});