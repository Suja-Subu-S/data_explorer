
const productsContainer = document.querySelector("#products");
const status = document.querySelector("#status");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");

let products = [];

async function loadProducts() {
    status.textContent = "Loading products...";

    try {
        const response = await fetch("https://dummyjson.com/products?limit=20");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        products = data.products;

        const categories = [...new Set(products.map(product => product.category))];

        category.innerHTML = '<option value="">All Categories</option>' +
            categories.map(item => `<option value="${item}">${item}</option>`).join("");

        filterProducts();

    } catch (error) {
        productsContainer.innerHTML = "";
        status.textContent = "Error: " + error.message;
    }
}

function displayProducts(list) {
    if (list.length === 0) {
        productsContainer.innerHTML = "";
        status.textContent = "No products found.";
        return;
    }

    status.textContent = list.length + " products found";

    productsContainer.innerHTML = list.map(product => `
        <article class="card">
            <img 
                src="${product.thumbnail}" 
                alt="${product.title}"
                onerror="this.src='https://placehold.co/300x200?text=No+Image'"
            >
            <h3>${product.title}</h3>
            <p>Price: $${product.price}</p>
            <p>Rating: ${product.rating}</p>
            <p>Category: ${product.category}</p>
        </article>
    `).join("");
}

function filterProducts() {
    const searchText = search.value.toLowerCase();
    const selectedCategory = category.value;
    const sortOrder = sort.value;

    let filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchText) &&
        (selectedCategory === "" || product.category === selectedCategory)
    );

    if (sortOrder === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
sort.addEventListener("change", filterProducts);

loadProducts();
