// --- მონაცემები (მენიუს შიგთავსი) ---
const menuData = [
    // ხინკალი
    { id: 1, name: "ხინკალი ქალაქური", category: "ხინკალი", price: 1.5, desc: "ხორცი, მწვანილი, სანელებლები", image: "🥟" },
    { id: 2, name: "ხინკალი მთიულური", category: "ხინკალი", price: 1.5, desc: "ხორცი, ხახვი, წიწაკა", image: "🥟" },
    { id: 3, name: "ხინკალი ყველით", category: "ხინკალი", price: 1.2, desc: "იმერული ყველი, კარაქი", image: "🥟" },
    // ხაჭაპური
    { id: 4, name: "აჭარული ხაჭაპური", category: "ხაჭაპური", price: 14.0, desc: "ნავი, ყველი, კვერცხი, კარაქი", image: "🧀" },
    { id: 5, name: "იმერული ხაჭაპური", category: "ხაჭაპური", price: 12.0, desc: "მრგვალი, იმერული ყველი", image: "🧀" },
    { id: 6, name: "მეგრული ხაჭაპური", category: "ხაჭაპური", price: 15.0, desc: "ყველი ზემოდან და შიგნით", image: "🧀" },
    // მთავარი კერძები
    { id: 7, name: "მწვადი ღორის", category: "მთავარი", price: 22.0, desc: "ღორის ხორცი, ხახვი, ბროწეული", image: "🍖" },
    { id: 8, name: "ოსტრი", category: "მთავარი", price: 18.0, desc: "საქონლის ხორცი პომიდვრის სოუსში", image: "🍲" },
    { id: 9, name: "შქმერული", category: "მთავარი", price: 25.0, desc: "ქათამი ნივრის სოუსში", image: "🍗" },
    // სალათები
    { id: 10, name: "ქართული სალათი", category: "სალათები", price: 9.0, desc: "პომიდორი, კიტრი, ნიგვზით", image: "🥗" },
    { id: 11, name: "ფხალის ასორტი", category: "სალათები", price: 16.0, desc: "ისპანახი, ჭარხალი, ბადრიჯანი", image: "🥗" },
    // დესერტები
    { id: 12, name: "ჩურჩხელა", category: "დესერტი", price: 5.0, desc: "თხილი/ნიგოზი თათარაში", image: "🍇" },
    { id: 13, name: "ფელამუში", category: "დესერტი", price: 7.0, desc: "ყურძნის წვენის დესერტი", image: "🍮" },
    // სასმელები
    { id: 14, name: "ლიმონათი", category: "სასმელი", price: 3.5, desc: "მსხალი, ტარხუნა, ლიმონი", image: "🥤" },
    { id: 15, name: "ღვინო საფერავი", category: "სასმელი", price: 35.0, desc: "წითელი მშრალი, ბოთლი", image: "🍷" },
    { id: 16, name: "ბორჯომი", category: "სასმელი", price: 3.0, desc: "მინერალური წყალი", image: "💧" }
];

let cart = {}; // {id: quantity} ფორმატით ინახავს კალათას
let currentCategory = 'ხინკალი'; // საწყისი კატეგორია

// ქართული კატეგორიის სახელები
const categoryTranslations = {
    'ხინკალი': 'ხინკალი',
    'ხაჭაპური': 'ხაჭაპური',
    'მთავარი': 'მთავარი კერძები',
    'სალათები': 'სალათები',
    'დესერტი': 'დესერტი',
    'სასმელი': 'სასმელი'
};


// --- ინიციალიზაცია ---
document.addEventListener('DOMContentLoaded', () => {
    initCategories();
    renderMenu();
    // შემთხვევითი 4-ნიშნა შეკვეთის ID-ის მინიჭება (მიმტანის რეჟიმისთვის)
    document.getElementById('order-id').innerText = Math.floor(1000 + Math.random() * 9000);
});

// --- ძირითადი ფუნქციები ---

window.initCategories = function() {
    const categories = [...new Set(menuData.map(item => item.category))];
    const container = document.getElementById('category-filters');
    
    if (!categories.includes(currentCategory) && categories.length > 0) {
        currentCategory = categories[0];
    }
    
    container.innerHTML = categories.map(cat => `
        <button 
            onclick="filterCategory('${cat}')" 
            class="category-btn px-6 py-3 rounded-full border border-gray-300 text-base font-medium text-gray-700 bg-white hover:bg-orange-50 focus:outline-none transition-colors shadow-sm ${cat === currentCategory ? 'active' : ''}"
            data-cat="${cat}"
        >
            ${categoryTranslations[cat] || cat}
        </button>
    `).join('');

    scrollToSection('menu-section');
}

window.filterCategory = function(cat) {
    currentCategory = cat;
    // აქტიური ღილაკის განახლება
    document.querySelectorAll('.category-btn').forEach(btn => {
        if(btn.dataset.cat === cat) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    renderMenu();
}

window.renderMenu = function() {
    const grid = document.getElementById('menu-grid');

    const filtered = menuData.filter(item => item.category === currentCategory);

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-span-4 text-center py-10 text-gray-500 text-xl font-medium">ამ კატეგორიაში კერძი არ არის</div>';
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <div class="food-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col">
            <div class="h-48 bg-orange-100 flex items-center justify-center text-7xl">
                ${item.image}
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-2xl font-bold text-gray-900">${item.name}</h3>
                    <span class="text-xl font-extrabold text-orange-700">₾${item.price.toFixed(2)}</span>
                </div>
                <p class="text-gray-500 text-sm mb-4 flex-1">${item.desc}</p>
                <button onclick="addToCart(${item.id}, event)" class="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-xl shadow-md text-base font-medium text-white bg-gray-900 hover:bg-orange-700 transition-colors">
                    <i class="fas fa-plus mr-2"></i> კალათაში დამატება
                </button>
            </div>
        </div>
    `).join('');
}

window.addToCart = function(id, event) {
    if (cart[id]) {
        cart[id]++;
    } else {
        cart[id] = 1;
    }
    updateCartUI();
    
    // დამატების უკუკავშირი
    const btn = event.currentTarget;
    const originalHTML = btn.innerHTML;
    const originalClasses = btn.className;
    
    btn.innerHTML = '<i class="fas fa-check mr-2"></i> დამატებულია';
    btn.classList.replace('bg-gray-900', 'bg-green-600');
    btn.classList.replace('hover:bg-orange-700', 'hover:bg-green-700');

    setTimeout(() => {
        btn.className = originalClasses;
        btn.innerHTML = originalHTML;
    }, 1000);
}

window.removeFromCart = function(id) {
    if (cart[id]) {
        cart[id]--;
        if (cart[id] <= 0) delete cart[id];
        updateCartUI();
    }
}

window.clearCart = function() {
    cart = {};
    updateCartUI();
}

function getCartDetails() {
    let items = [];
    let total = 0;
    let count = 0;

    for (const [id, qty] of Object.entries(cart)) {
        const item = menuData.find(i => i.id == id);
        if (item) {
            items.push({ ...item, qty });
            total += item.price * qty;
            count += qty;
        }
    }
    return { items, total, count };
}

window.updateCartUI = function() {
    const { items, total, count } = getCartDetails();
    
    // სამკერდე ნიშნის განახლება
    const badge = document.getElementById('cart-badge');
    badge.innerText = count;
    badge.classList.toggle('hidden', count === 0);

    // კალათის სიის განახლება
    const list = document.getElementById('cart-items-list');
    const emptyMsg = document.getElementById('empty-cart-msg');
    
    if (items.length === 0) {
        list.innerHTML = '';
        emptyMsg.classList.remove('hidden');
        document.getElementById('cart-total').innerText = '₾0.00';
    } else {
        emptyMsg.classList.add('hidden');
        list.innerHTML = items.map(item => `
            <li class="flex py-4">
                <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-orange-50 flex items-center justify-center text-3xl">
                    ${item.image}
                </div>
                <div class="ml-4 flex flex-1 flex-col justify-between">
                    <div>
                        <div class="flex justify-between text-base font-medium text-gray-900">
                            <h3>${item.name}</h3>
                            <p class="ml-4 text-orange-600 font-bold">₾${(item.price * item.qty).toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="flex flex-1 items-end justify-between text-sm mt-1">
                        <div class="flex items-center border border-gray-300 rounded-full overflow-hidden shadow-sm">
                            <button onclick="removeFromCart(${item.id})" class="px-3 py-1 hover:bg-red-50 text-red-600 font-bold transition-colors">-</button>
                            <span class="px-3 text-gray-900 font-medium">${item.qty}</span>
                            <button onclick="addToCart(${item.id}, event)" class="px-3 py-1 hover:bg-green-50 text-green-600 font-bold transition-colors">+</button>
                        </div>
                    </div>
                </div>
            </li>
        `).join('');

        document.getElementById('cart-total').innerText = '₾' + total.toFixed(2);
    }
}

window.toggleCart = function() {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('hidden');
}

window.scrollToSection = function(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// --- მიმტანის რეჟიმი ---
window.openWaiterMode = function() {
    const { items, total } = getCartDetails();
    if (items.length === 0) {
        // გაფრთხილება (კონსოლი ან მოდალი alert-ის ნაცვლად)
        console.warn("კალათა ცარიელია.");
        return;
    }

    const list = document.getElementById('waiter-list');
    list.innerHTML = items.map(item => `
        <div class="flex justify-between items-center bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
            <div class="flex flex-col">
                <span class="text-3xl font-extrabold text-white">${item.name}</span>
                <span class="text-lg text-gray-400 mt-1">₾${item.price} x ${item.qty}</span>
            </div>
            <div class="text-5xl font-extrabold text-yellow-400 bg-gray-900 px-6 py-3 rounded-xl">
                ${item.qty}
            </div>
        </div>
    `).join('');

    document.getElementById('waiter-total').innerText = '₾' + total.toFixed(2);
    document.getElementById('waiter-modal-overlay').style.display = 'block';
    toggleCart(); // ნორმალური კალათის დახურვა
    document.body.style.overflow = 'hidden'; // სქროლის დაბლოკვა
}

window.closeWaiterMode = function() {
    document.getElementById('waiter-modal-overlay').style.display = 'none';
    document.body.style.overflow = 'auto'; // სქროლის აღდგენა
}