// ​The objective of this project is to develop a Task Management System that allows users to perform CRUD operations (Create, Read, Update, Delete) on a list of tasks. The project will also incorporate a priority-based filter feature to help users organize and manage their tasks efficiently.

const productsData = JSON.parse(localStorage.getItem('products')) || [
    {
        id: 1,
        name: "Laptop",
        image: "https://img.freepik.com/free-photo/laptop-with-sun-background_1232-429.jpg?semt=ais_incoming&w=740&q=80",
        price: 800,
        priority: "High",
        description: "A high-performance laptop suitable for all your computing needs."
    },
    {
        id: 2,
        name: "Smartphone",
        image: "https://media.wired.com/photos/68aea51bcb3116c38839e105/4:3/w_640%2Cc_limit/Google%2520Pixel%252010%2520screen%2520SOURCE%2520Julian%2520Chokkattu.png",
        price: 500,
        priority: "Medium",
        description: "A sleek smartphone with the latest features and a powerful camera."
    },
    {
        id: 3,
        name: "Tablet",
        image: "https://5.imimg.com/data5/SELLER/Default/2023/12/372325508/ZZ/TZ/XX/180833002/tab-m10-25-65cms-10-1-4gb-64gb-storm-grey-500x500.png",
        price: 300,
        priority: "Low",
        description: "A lightweight tablet perfect for entertainment and productivity on the go."
    },
    {
        id: 4,
        name: "Monitor",
        image: "https://www.intex.in/cdn/shop/products/IT-1701.jpg?v=1665833184",
        price: 200,
        priority: "High",
        description: "A high-resolution monitor for an immersive viewing experience."
    },
    {
        id: 5,
        name: "Keyboard",
        image: "https://rukminim2.flixcart.com/image/480/640/ktbu6q80/keyboard/laptop-keyboard/b/c/e/usb-wired-slim-keyboard-with-chocolate-keys-typist-mini-enter-original-imag6p56fahrh6cm.jpeg?q=90",
        price: 50,
        priority: "Low",
        description: "A comfortable keyboard with responsive keys for efficient typing."
    }
];

const productsList = document.getElementById('products-list');
const addBtn = document.getElementById('add-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formSection = document.getElementById('product-form');
const formTitle = document.getElementById('form-title');
const form = document.getElementById('form');

function displayProducts(products) {
    productsList.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'col-md-4 my-4';
        productCard.innerHTML = `
            <div class="card h-100 rounded-4 shadow">
                <div class="w-100 rounded-4" style="height: 300px; overflow: hidden;">
                    <img src="${product.image}" class="card-img-top img-fluid w-100 h-100" alt="${product.name}">
                </div>
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text"><strong>Price:</strong> $${product.price}</p>
                    <p class="card-text"><strong>Priority:</strong> ${product.priority}</p>
                    <button class="btn btn-primary" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </div>
        `;
        productsList.appendChild(productCard);
    });
}

addBtn.addEventListener('click', () => {
    formTitle.textContent = 'Add New Product';
    form.reset();
    formSection.style.display = 'block';
    addBtn.style.display = 'none';
});

cancelBtn.addEventListener('click', () => {
    formSection.style.display = 'none';
    addBtn.style.display = 'block';
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById('productId').value;
    const name = document.getElementById('name').value.trim();
    const image = document.getElementById('image').value.trim();
    const price = document.getElementById('price').value.trim();
    const description = document.getElementById('description').value.trim();
    const priority = document.getElementById('priority').value.trim();

    if (!name || !image || !price || !description || !priority) {
        alert('Please fill out all fields!');
        return;
    }

    if (id) {
        const index = productsData.findIndex(p => p.id == id);
        if (index !== -1) {
            productsData[index] = { id: Number(id), name, image, price, description, priority };
        }
    } else {
        const newProduct = {
            id: Date.now(),
            name,
            image,
            price,
            description,
            priority
        };
        productsData.push(newProduct);
    }

    localStorage.setItem('products', JSON.stringify(productsData));
    displayProducts(productsData);
    formSection.style.display = "none";
    addBtn.style.display = "block";
});

window.editProduct = function (id) {
    const product = productsData.find(p => p.id === id);

    document.getElementById('form-title').innerText = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('name').value = product.name;
    document.getElementById('image').value = product.image;
    document.getElementById('price').value = product.price;
    document.getElementById('description').value = product.description;
    document.getElementById('priority').value = product.priority;

    formSection.style.display = 'block';
    addBtn.style.display = 'none';
};

window.deleteProduct = function (id) {
    if (confirm('Are you sure you want to delete this product?')) {
        const index = productsData.findIndex(p => p.id === id);
        if (index !== -1) {
            productsData.splice(index, 1);
            localStorage.setItem('products', JSON.stringify(productsData));
            displayProducts(productsData);
        }
    }
};

displayProducts(productsData);
