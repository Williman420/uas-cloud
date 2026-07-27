const products = [

{
    name:"Gaming Laptop",
    category:"Laptop",
    price:1299,
    image:"images/laptop.jpg"
},

{
    name:"Wireless Headphones",
    category:"Accessory",
    price:149,
    image:"images/headphones.jpg"
},

{
    name:"Smartphone Pro",
    category:"Phone",
    price:899,
    image:"images/phone.jpg"
},

{
    name:"Smart Watch",
    category:"Accessory",
    price:249,
    image:"images/watch.jpg"
},

{
    name:"Business Laptop",
    category:"Laptop",
    price:1099,
    image:"images/laptop.jpg"
},

{
    name:"Android Phone",
    category:"Phone",
    price:699,
    image:"images/phone.jpg"
}

];

const catalog=document.getElementById("catalog");

function display(items){

    catalog.innerHTML="";

    items.forEach(product=>{

        catalog.innerHTML+=`

        <div class="card">

            <img src="${product.image}" alt="">

            <div class="content">

                <p class="category">${product.category}</p>

                <h2>${product.name}</h2>

                <div class="price">$${product.price}</div>

                <button onclick="alert('${product.name} added to cart!')">
                    Add to Cart
                </button>

            </div>

        </div>

        `;

    });

}

display(products);

const search=document.getElementById("search");
const category=document.getElementById("category");

function filterProducts(){

    const text=search.value.toLowerCase();
    const cat=category.value;

    const filtered=products.filter(product=>{

        const matchesName=product.name.toLowerCase().includes(text);

        const matchesCategory=
            cat==="all" || product.category===cat;

        return matchesName && matchesCategory;

    });

    display(filtered);

}

search.addEventListener("input",filterProducts);
category.addEventListener("change",filterProducts);