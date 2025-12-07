// PRODUCTS LIST
const products = [
    { id: 1, name: "Men T-Shirt", price: 150, category: "men", img: "https://mir-s3-cdn-cf.behance.net/projects/404/58ff28228336413.Y3JvcCw0NTAwLDM1MTksMCwxNjc.jpg" },
    { id: 2, name: "Women Jacket", price: 300, category: "women", img: "https://media.maxfashion.com/i/max/C25WCTFSJKT304BROWNDARK-C25WCTFSJKT304-MXWIN25240625_07-2100.jpg?$prodimg-d-prt-2$&$quality-standard$&fmt=auto&sm=c" },
    { id: 3, name: "Running Shoes", price: 450, category: "shoes", img: "https://hips.hearstapps.com/hmg-prod/images/running-shoes-005-68419d3f4376f.jpg?crop=1xw:0.84375xh;center,top&resize=1200:*" },
    { id: 4, name: "Cap", price: 80, category: "accessories", img: "https://img01.ztat.net/article/spp-media-p1/2a363202238031fa9a3295d590b51019/037d4bc8941c498687fc0eb37abcdf9f.jpg?imwidth=762&filter=packshot" },
    { id: 5, name: "Men Hoodie", price: 200, category: "men", img: "https://echolope.com/cdn/shop/files/mens-premium-dark-grey-hoodie-for-men-comfort-and-durability-155788_grande.jpg?v=1745549187" },

    { id: 6, name: "Sunglasses", price: 120, category: "accessories", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 7, name: "Summer Dress", price: 350, category: "women", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 8, name: "Leather Boots", price: 550, category: "shoes", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 9, name: "Denim Jeans", price: 280, category: "men", img: "https://www.dmljeans.co.uk/cdn/shop/products/1_0b4cc42f-0807-4dfc-a0d1-eb183060f461.jpg?v=1679408069" },
    { id: 10, name: "Smart Watch", price: 900, category: "accessories", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },

    { id: 11, name: "Luxury Handbag", price: 700, category: "accessories", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 12, name: "Classic Suit", price: 1200, category: "men", img: "https://cdn.webshopapp.com/shops/268192/files/438191679/640x800x1/3-piece-tweed-suit-classic-navy-chalk-stripe.jpg" },
    { id: 13, name: "High Heels", price: 400, category: "shoes", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 14, name: "Leather Belt", price: 90, category: "accessories", img: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 15, name: "Floral Blouse", price: 220, category: "women", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 16, name: "Nike Sneakers", price: 600, category: "shoes", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 17, name: "Winter Scarf", price: 110, category: "accessories", img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 18, name: "Casual Shorts", price: 180, category: "men", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 19, name: "Pink Skirt", price: 250, category: "women", img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id: 20, name: "Beanie Hat", price: 70, category: "accessories", img: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
];

// DISPLAY PRODUCTS
function displayProducts(list) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";
    list.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>`;
    });
}
displayProducts(products);

// SEARCH
document.getElementById("searchInput").addEventListener("input", function () {
    const val = this.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(val));
    displayProducts(filtered);
});

// CATEGORY FILTER
document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-category");
        displayProducts(
            category === "all" ? products : products.filter(p => p.category === category)
        );
    });
});

// CART
let cart = [];

function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    document.getElementById("cartCount").innerText = cart.length;
}

function showHome() {
    document.getElementById("productGrid").style.display = "grid";
    document.querySelector(".product-controls").style.display = "flex";
    document.getElementById("cartPage").style.display = "none";
}

function showCartPage() {
    document.getElementById("productGrid").style.display = "none";
    document.querySelector(".product-controls").style.display = "none";
    document.getElementById("cartPage").style.display = "block";
    displayCartItems();
}

// DISPLAY CART ITEMS
function displayCartItems() {
    const box = document.getElementById("cartItems");
    const totalBox = document.getElementById("totalPrice");
    box.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        box.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price}</span>
                <button onclick="removeFromCart(${index})" 
                    style="background:#ff4d4d; color:white; border:none; padding:6px 12px; border-radius:8px; cursor:pointer;">
                    Delete
                </button>
            </div>`;
    });

    totalBox.innerText = total;

    if (cart.length > 0) {
        box.innerHTML += `
            <div style="text-align:center; margin-top:25px;">
                <button onclick="confirmPurchase()" 
                    style="background:#6c5ce7; color:white; padding:12px 25px; font-size:18px; border-radius:12px; border:none; cursor:pointer;">
                    Confirm Purchase
                </button>
            </div>
        `;
    }
}

// DELETE FROM CART
function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById("cartCount").innerText = cart.length;
    displayCartItems();
}

// CONFIRM
function confirmPurchase() {
    alert("🎉 Purchase Completed Successfully!");
    cart = [];
    document.getElementById("cartCount").innerText = 0;
    displayCartItems();
}
