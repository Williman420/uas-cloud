const products = [
  {
    name: "Seiko 6139 Pogue",
    desc: "Iconic automatic flyback chronograph with yellow sunburst dial.",
    year: "1972",
    condition: "Excellent",
    price: 2450,
    image: "images/seiko1.png",
  },
  {
    name: "Seiko 7016-5001 Monaco",
    desc: "Square TV-case automatic flyback chronograph with stacked sub-dial.",
    year: "1969",
    condition: "Very Good",
    price: 1850,
    image: "images/seikoMonaco.png",
  },
  {
    name: "King Seiko 45KS",
    desc: "Hi-Beat 36,000 vph manual wind with sharp Zaratsu polished case.",
    year: "1969",
    condition: "Very Good",
    price: 1850,
    image: "images/seiko3.png",
  },
  {
    name: "Seiko 5 Sports Speed-Timer",
    desc: "JDM vintage flyback chronograph featuring blue/teal sunburst dial.",
    year: "1972",
    condition: "Very Good",
    price: 1200,
    image: "images/seiko4.png",
  },
];

const catalog = document.getElementById("catalog");

function display(items) {
  catalog.innerHTML = "";

  items.forEach((product) => {
    catalog.innerHTML += `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <div class="content">
                <h2>${product.name}</h2>
                <p class="description">${product.desc}</p>
                <div class="price">$${product.price}</div>
                <button onclick="contactWhatsApp('${product.name}', ${product.price})">
                  Inquire on WhatsApp
                </button>
            </div>
        </div>
        `;
  });
}

display(products);

const search = document.getElementById("search");
const category = document.getElementById("category");

function contactWhatsApp(name, price) {

    const phone = "6281234567890"; // Replace with your WhatsApp number

    const message = `Hello Vintage Timepieces!

I'm interested in this watch:

⌚ ${name}
💰 $${price.toLocaleString("en-US")}

Is it still available?

Thank you.`;

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}

function filterProducts() {
  const text = search.value.toLowerCase();
  const cat = category.value;

  const filtered = products.filter((product) => {
    // Search now matches against both name and description
    const matchesNameOrDesc =
      product.name.toLowerCase().includes(text) ||
      product.desc.toLowerCase().includes(text);

    const matchesCategory = cat === "all" || product.category === cat;

    return matchesNameOrDesc && matchesCategory;
  });

  display(filtered);
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
