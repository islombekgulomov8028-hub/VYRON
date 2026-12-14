
let products = [
    {
        product: "Kawasaki Ninja H2 / H2 SX",
        price: 28.717,
        quantity: 5,
        category: "Smartphone",
        brand: "BYD",
        color: "grey",
        releaseDate: "2022-03-01",
        rating: 4.5,
        warranty: 1,
        weight: "200g",
        image: "https://tse1.mm.bing.net/th/id/OIP.yIS913kFV87OLFxO9CHxPQHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        product: "	Yamaha YZF-R1",
        price: 5.659,
        quantity: 4,
        category: "Smartphone",
        brand: "Samsung",
        color: "Blue",
        releaseDate: "2022-02-01",
        rating: 4.8,
        warranty: 1,
        weight: "170g",
        image: "https://tse1.mm.bing.net/th/id/OIP.VNu0UVuF0A9tu6lGtL2IFwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        product: " 	Kawasaki Ninja 400",
        price: 3.330,
        quantity: 6,
        category: "Smartphone",
        brand: "Apple",
        color: "black",
        releaseDate: "2022-09-01",
        rating: 4.9,
        warranty: 1,
        weight: "204g",
        image: "https://th.bing.com/th/id/OIP.TifH7IZVtUXf7qf2GQ--bQHaFj?w=214&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Kawasaki Ninja ZX-10R",
        price: 8.321,
        quantity: 3,
        category: "Smartphone",
        brand: "OnePlus",
        color: "red",
        releaseDate: "2022-03-01",
        rating: 4.7,
        warranty: 1,
        weight: "200g",
        image: "https://th.bing.com/th/id/OIP.gdUDxUVc-bZX7_z7pmCyWAHaE7?w=204&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: " Kawasaki Ninja 650",
        price: 5.409,
        quantity: 5,
        category: "Smartphone",
        brand: "Google",
        color: "grey",
        releaseDate: "2021-10-01",
        rating: 4.6,
        warranty: 1,
        weight: "207g",
        image: "https://th.bing.com/th?id=OIF.CYhnqXs7ngyGr2FM%2fkiV9Q&w=229&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"  
    },
    {
        product: "BMW R 1250 GS",
        price: 20.813,
        quantity: 4,
        category: "Smartphone",
        brand: "Apple",
        color: "Silver",
        releaseDate: "2020-11-01",
        rating: 4.8,
        warranty: 1,
        weight: "1.29kg",
        image: "https://th.bing.com/th/id/OIP.LRZmjE6ckBEXUwfVWoK_1gHaFO?w=214&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Kawasaki Ninja 1000SX",
        price: 8.321,
        quantity: 3,
        category: "chevrolet",
        brand: "Dell",
        color: "grey",
        releaseDate: "2021-01-01",
        rating: 4.7,
        warranty: 1,
        weight: "1.2kg",
        image: "https://th.bing.com/th/id/OIP._Mvl6bJ8HXxxwLkIypRNLQHaFj?w=253&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "BMW R nineT",
        price: 19.971 ,
        quantity: 5,
        category: "chevrolet",
        brand: "HP",
        color: "white",
        releaseDate: "2021-06-01",
        rating: 4.6,
        warranty: 1,
        weight: "1.3kg",
        image: "https://th.bing.com/th/id/OIP.funLZyodJr3d8I-aHZmPJgHaEc?w=268&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Kawasaki Ninja ZX-10R",
        price: 16.999,
        quantity: 2,
        category: "chevrolet",
        brand: "Lenovo",
        color: "",
        releaseDate: "2021-02-01",
        rating: 4.9,
        warranty: 1,
        weight: "1.1kg",
        image: "https://th.bing.com/th/id/OIP.0Vn-o9IPw-MvJCvSq0mVfwHaHa?w=185&h=184&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Ducati Panigale V4",
        price: 27.795,
        quantity: 4,
        category: "chevrolet",
        brand: "Asus",
        color: "Black",
        releaseDate: "2020-12-01",
        rating: 4.7,
        warranty: 1,
        weight: "1.4kg",
        image: "https://th.bing.com/th/id/OIP.0b3NBY2zRGvCST8Oy2jSBwHaFj?w=273&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Kawasaki Ninja 1100SX",
        price: 13.999,
        quantity: 6,
        category: "chevrolet",
        brand: "Samsung",
        color: "Black",
        releaseDate: "2020-08-05",
        rating: 4.6,
        warranty: 1,
        weight: "500g",
        image: "https://th.bing.com/th/id/OIP.hnUW0-RzGzruvczasMypVgHaFj?w=234&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
    {
        product: "Yamaha MT-09 ",
        price: 11.211,
        quantity: 5,
        category: "chevrolet",
        brand: "Apple",
        color: "",
        releaseDate: "2021-04-01",
        rating: 4.9,
        warranty: 1,
        weight: "468g",
        image: "https://th.bing.com/th/id/OIP.WpES6MJZwSvrR5bpoje_ZAHaGQ?w=222&h=186&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    },
   
];  

let btn4 = document.querySelector(".btn4");
let minVal = document.querySelector(".minVal");
let maxVal = document.querySelector(".maxVal");

let sortOrg = document.querySelector(".sortOrg");
let sortUp = document.querySelector(".sortUp");
let sortDown = document.querySelector(".sortDown");

let box = document.querySelector(".box");

let cart = [];

function formatPrice(price) {
    return Number(price).toLocaleString("en-US") + "$";
}


// CARDLAR
function write(data) {

    if (data.length === 0) {
        box.innerHTML = `
            <h1 style="color:white">
                Mahsulot topilmadi
            </h1>
        `;
        return;
    }

    box.innerHTML = data.map(e => {

        let index = products.indexOf(e);

        return `
            <div class="card"
                onclick="showDetails(${index})"
                style="cursor:pointer;">

                <img src="${e.image}" alt="${e.product}">

                <h1>${e.product}</h1>

                <h1>${formatPrice(e.price)}</h1>

                <p>${e.releaseDate}</p>

                <button
                    onclick="event.stopPropagation();addToCart(${index})"
                    style="
                        background:#d4af37;
                        color:black;
                        border:0;
                        padding:13px 20px;
                        border-radius:8px;
                        cursor:pointer;
                        font-weight:bold;
                    ">
                    sotib olish
                </button>

            </div>
        `;

    }).join("");

}

write(products);


// SAVATGA QO'SHISH
function addToCart(index) {

    let item = products[index];

    cart.push(item);

    updateCart();

    alert(item.product + " savatga qo'shildi!");

}


// SAVATNI YANGILASH
function updateCart() {

    document.getElementById("cartCount").innerText = cart.length;

    let cartItems = document.getElementById("cartItems");
    let cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index) => {

        total += item.price;

        cartItems.innerHTML += `

            <div style="
                display:flex;
                align-items:center;
                gap:12px;
                border-bottom:1px solid #555;
                padding:12px 0;
            ">

                <img src="${item.image}" style="
                    width:85px;
                    height:65px;
                    object-fit:cover;
                    border-radius:8px;
                ">

                <div style="flex:1;">
                    <h3>${item.product}</h3>
                    <p style="color:#d4af37;">
                        ${formatPrice(item.price)}
                    </p>
                </div>

                <button onclick="removeCart(${index})" style="
                    background:red;
                    color:white;
                    border:0;
                    padding:10px;
                    border-radius:7px;
                    cursor:pointer;
                ">
                    O'chirish
                </button>

            </div>

        `;

    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Savat bo'sh!</h3>";
    }

    cartTotal.innerHTML = `
        <h3>Jami mahsulot: ${cart.length} ta</h3>

        <h2 style="color:#d4af37;">
            Umumiy narx: ${formatPrice(total)}
        </h2>
    `;

}


// O'CHIRISH
function removeCart(index) {

    cart.splice(index,1);

    updateCart();

}


// SAVATNI OCHISH
document.getElementById("cartBtn").onclick = function() {

    updateCart();

    document.getElementById("cartModal").style.display = "flex";

};


// SAVATNI YOPISH
function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}


// CARD MA'LUMOTLARI
function showDetails(index) {

    let item = products[index];

    document.getElementById("productDetails").innerHTML = `

        <img src="${item.image}" style="
            width:100%;
            height:230px;
            object-fit:cover;
            border-radius:12px;
        ">

        <h2>${item.product}</h2>

        <h2 style="color:#d4af37;">
            ${formatPrice(item.price)}
        </h2>

        <p>Brend: ${item.brand}</p>
        <p>Rangi: ${item.color || "Ko'rsatilmagan"}</p>
        <p>Sana: ${item.releaseDate}</p>
        <p>Reyting: ⭐ ${item.rating}</p>
        <p>Kafolat: ${item.warranty} yil</p>
        <p>Og'irligi: ${item.weight}</p>
        <p>Miqdori: ${item.quantity}</p>

        <button onclick="addToCart(${index})" style="
            width:100%;
            background:#d4af37;
            color:black;
            border:0;
            padding:15px;
            border-radius:9px;
            cursor:pointer;
            font-weight:bold;
        ">
            🛒 Savatga qo'shish
        </button>

    `;

    document.getElementById("detailModal").style.display = "flex";

}


// MA'LUMOTNI YOPISH
function closeDetails() {
    document.getElementById("detailModal").style.display = "none";
}


// TASHQARISINI BOSGANDA YOPISH
document.getElementById("cartModal").onclick = function(e) {
    if (e.target === this) closeCart();
};

document.getElementById("detailModal").onclick = function(e) {
    if (e.target === this) closeDetails();
};


// QIDIRISH
btn4.onclick = () => {

    let minPrice = minVal.value.trim() === ""
        ? 0 : Number(minVal.value);

    let maxPrice = maxVal.value.trim() === ""
        ? Infinity : Number(maxVal.value);

    let result = products.filter(e =>
        e.price >= minPrice && e.price <= maxPrice
    );

    write(result);

};


// ARZON
sortUp.onclick = () => {

    let result = [...products].sort((a,b) => a.price - b.price);

    write(result);

};


// QIMMAT
sortDown.onclick = () => {

    let result = [...products].sort((a,b) => b.price - a.price);

    write(result);

};


// NORMAL
sortOrg.onclick = () => {

    minVal.value = "";
    maxVal.value = "";

    write(products);

};


updateCart();

