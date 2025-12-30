// ข้อมูลเมนูอาหาร
const products = [
    { id: 1, name: 'ข้าวกะเพรา', price: 50, description: 'จานเดียว', img: 'https://s359.kapook.com/pagebuilder/77e69f79-d857-4153-9052-b8a20d7259d8.jpg' },
    { id: 2, name: 'ต้มยำกุ้ง', price: 120, description: 'รสเด็ด', img: 'https://d3h1lg3ksw6i6b.cloudfront.net/media/image/2023/04/24/5608757681874e1ea5df1aa41d5b2e3d_How_To_Make_Tom_Yam_Kung_The_Epitome_Of_Delicious_And_Nutritious_Thai_Cuisine3.jpg' },
    { id: 3, name: 'ข้าวผัด', price: 45, description: 'หอมกรุ่น', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXJ_0jtbaOTSsS95tldoCAC0LRp23icfl10A&s' },
    { id: 4, name: 'ส้มตำ', price: 40, description: 'แซ่บนัว', img: 'https://aowtakiabseafood.com/delivery/wp-content/uploads/2019/06/20180606_115316.jpg' }
];

let cart = [];

function displayMenu() {
    const menuList = document.getElementById('menu-list');
    menuList.innerHTML = products.map(product => `
        <div class="beach-card overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div class="relative h-48 overflow-hidden">
                <img src="${product.img}" alt="${product.name}" 
                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute top-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm">
                    <span class="text-blue-600 font-bold">${product.price}.-</span>
                </div>
            </div>
            
            <div class="p-5">
                <h3 class="font-bold text-xl text-blue-900 mb-1">${product.name}</h3>
                <p class="text-sm text-gray-500 mb-4">${product.description}</p>
                
                <button onclick="addToCart(${product.id})" 
                    class="btn-ocean w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95">
                    <span>Add to Order</span>
                    <span class="text-lg">🌴</span>
                </button>
            </div>
        </div>
    `).join('');
}

// 2. เพิ่มสินค้าลงตะกร้า (ป้องกันข้อมูลซ้ำ)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

// 3. ลดจำนวนสินค้า
function decreaseQty(productId) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem.quantity > 1) {
        cartItem.quantity -= 1;
    } else {
        removeFromCart(productId);
    }
    renderCart();
}

// 4. ลบสินค้าออก
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

// 5. ล้างตะกร้า
function clearCart() {
    cart = [];
    renderCart();
}

// 6. อัปเดตการแสดงผลตะกร้าและคำนวณราคา
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const totalUnique = document.getElementById('total-unique-items');
    const totalItems = document.getElementById('total-items-count');
    const grandTotal = document.getElementById('grand-total');

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-gray-400 text-center py-4">ไม่มีสินค้าในตะกร้า</p>';
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="border-b pb-4">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h4 class="font-bold">${item.name}</h4>
                        <p class="text-xs text-gray-400">${item.description}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm font-bold">${item.price} x ${item.quantity}</p>
                        <p class="text-sm">${item.price * item.quantity} บาท</p>
                    </div>
                </div>
                <div class="flex gap-2">
                    <button onclick="decreaseQty(${item.id})" class="flex-1 py-1 border rounded hover:bg-gray-50 text-sm">- ลด</button>
                    <button onclick="removeFromCart(${item.id})" class="flex-1 py-1 border rounded hover:bg-gray-50 text-sm text-red-500">🗑 ลบ</button>
                </div>
            </div>
        `).join('');
    }

    // คำนวณสรุปผล
    const uniqueCount = cart.length;
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    totalUnique.innerText = uniqueCount;
    totalItems.innerText = totalQty;
    grandTotal.innerText = totalPrice.toLocaleString();
}

// เริ่มต้นโปรแกรม
displayMenu();
renderCart();