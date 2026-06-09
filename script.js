let users = JSON.parse(localStorage.getItem('users')) || [];
function displayUsers() {
    const usersList = document.getElementById('usersList');
    usersList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.fullname} | ${user.phone} | ${user.city}`;
        usersList.appendChild(li);
    });
}
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newUser = {
        fullname: document.getElementById('fullname').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        date: new Date().toLocaleString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    displayUsers();
    this.reset();
    alert('Регистрация прошла успешно!');
});
let cart = JSON.parse(localStorage.getItem('pizzaCart')) || [];

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.querySelector('.cart-total');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        const price = getPriceBySize(item.size, item.title);
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        li.innerHTML = `
            <span>${item.title} (${item.size}) x${item.quantity}</span>
            <span>${itemTotal}₽</span>
            <button class="remove-item" data-index="${index}" style="background:#dc3545; padding:2px 8px; margin-left:10px;">✖</button>
        `;
        cartItems.appendChild(li);
    });
    
    cartTotal.textContent = `Итого: ${total}₽`;
    localStorage.setItem('pizzaCart', JSON.stringify(cart));
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            cart.splice(index, 1);
            updateCartDisplay();
        });
    });
}

function getPriceBySize(size, title) {
    const prices = {
        'Маргарита': {'маленькая': 300, 'средняя': 500, 'большая': 700},
        'Пепперони': {'маленькая': 350, 'средняя': 550, 'большая': 750},
        'Гавайская': {'маленькая': 320, 'средняя': 520, 'большая': 720},
        'Четыре сыра': {'маленькая': 400, 'средняя': 600, 'большая': 800},
        'Мясная': {'маленькая': 380, 'средняя': 580, 'большая': 780},
        'Вегетарианская': {'маленькая': 300, 'средняя': 500, 'большая': 700}
    };
    return prices[title]?.[size] || 500;
}

document.querySelectorAll('.pizza-card').forEach(card => {
    const title = card.querySelector('.pizza-title').textContent;
    const minusBtn = card.querySelector('.counter-minus');
    const plusBtn = card.querySelector('.counter-plus');
    const valueSpan = card.querySelector('.counter-value');
    const sizeSelect = card.querySelector('.pizza-size');
    const addBtn = card.querySelector('.add-to-cart');
    
    let count = 1;
    
    minusBtn.addEventListener('click', () => {
        if (count > 1) {
            count--;
            valueSpan.textContent = count;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        count++;
        valueSpan.textContent = count;
    });
    
    addBtn.addEventListener('click', () => {
        const size = sizeSelect.options[sizeSelect.selectedIndex].text.split(' ')[0];
        cart.push({
            title: title,
            size: size,
            quantity: count
        });
        updateCartDisplay();
        
        count = 1;
        valueSpan.textContent = count;
        
        alert(`✅ ${title} (${size}) x${count} добавлена в корзину!`);
    });
});


document.getElementById('clearCart')?.addEventListener('click', () => {
    cart = [];
    updateCartDisplay();
    alert('Корзина очищена');
});
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;
   
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

function getItemPrice(item) {
    const prices = {
        
        'Маргарита': {'маленькая': 300, 'средняя': 500, 'большая': 700},
        'Пепперони': {'маленькая': 350, 'средняя': 550, 'большая': 750},
        'Гавайская': {'маленькая': 320, 'средняя': 520, 'большая': 720},
        'Четыре сыра': {'маленькая': 400, 'средняя': 600, 'большая': 800},
        'Мясная': {'маленькая': 380, 'средняя': 580, 'большая': 780},
        'Вегетарианская': {'маленькая': 300, 'средняя': 500, 'большая': 700},
        
        'Кока-кола': {'0.33': 120, '0.5': 180, '1': 250},
        'Sprite': {'0.33': 120, '0.5': 180, '1': 250},
        'Fanta': {'0.33': 120, '0.5': 180, '1': 250},
        'Лимонад': {'0.33': 100, '0.5': 150, '1': 220},
       
        'Чизкейк': 200,
        'Брауни': 180,
        'Тирамису': 220,
        'Мороженое': 150
    };
    
    return prices[item.title];
}
function setupItemControls(container) {
    const minusBtn = container.querySelector('.counter-minus');
    const plusBtn = container.querySelector('.counter-plus');
    const valueSpan = container.querySelector('.counter-value');
    const addBtn = container.querySelector('.add-to-cart');
    const title = container.querySelector('.item-title, .pizza-title').textContent;
    
    let count = 1;
    
    if (minusBtn && plusBtn && valueSpan) {
        minusBtn.addEventListener('click', () => {
            if (count > 1) {
                count--;
                valueSpan.textContent = count;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            count++;
            valueSpan.textContent = count;
        });
    }
    
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            let size = null;
            let price = 0;
            const type = addBtn.dataset.type;
            
            const sizeSelect = container.querySelector('.pizza-size, .item-size');
            if (sizeSelect) {
                size = sizeSelect.options[sizeSelect.selectedIndex].text.split(' ')[0];
                const priceMatch = sizeSelect.options[sizeSelect.selectedIndex].text.match(/(\d+)₽/);
                price = priceMatch ? parseInt(priceMatch[1]) : 0;
            } else {
                price = getItemPrice({title: title});
            }
            
            cart.push({
                title: title,
                size: size || 'стандарт',
                quantity: count,
                price: price,
                type: type
            });
            
            updateCartDisplay();
            
        
            count = 1;
            if (valueSpan) valueSpan.textContent = count;
            
            alert(`✅ ${title} добавлен${type === 'drink' ? 'а' : type === 'dessert' ? ' десерт' : 'а'} в корзину!`);
        });
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.querySelector('.cart-total');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        li.innerHTML = `
            <span>${item.title} ${item.size !== 'стандарт' ? `(${item.size})` : ''} x${item.quantity}</span>
            <span>${itemTotal}₽</span>
            <button class="remove-item" data-index="${index}" style="background:#dc3545; padding:2px 8px; margin-left:10px; border:none; border-radius:5px; cursor:pointer;">✖</button>
        `;
        cartItems.appendChild(li);
    });
    
    cartTotal.textContent = `Итого: ${total}₽`;
    localStorage.setItem('pizzaCart', JSON.stringify(cart));
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            cart.splice(index, 1);
            updateCartDisplay();
        });
    });
}
document.querySelectorAll('.pizza-card, .item-card').forEach(card => {
    setupItemControls(card);
});
updateCartDisplay();

displayUsers();