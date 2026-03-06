const categoriesContainer = document.getElementById('categoriesContainer');
const plantsContainer = document.getElementById('plantsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const allTreesBtn = document.getElementById('allTreesBtn');
const treeDetailsModal = document.getElementById('tree-details-modal');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalPrice = document.getElementById('modalPrice');
const modalTitle = document.getElementById('modalTitle');
const cartContainer = document.getElementById('cartContainer');
const totalPrice = document.getElementById('totalPrice');
const emptyCartMsg = document.getElementById('emptyCartMsg');
let cart = [];


// Step 1: Server theke data anbo
// fetch('https://openapi.programming-hero.com/api/categories')
//     // Step 2: Data pele, shetake JavaScript object e convert korbo
//     .then((res) => res.json())
//     // Step 3: Convert kora data ta console e dekhabo
//     .then((data) => {
//         console.log(data);
//     });



async function loadCategories() {
    const res = await fetch('https://openapi.programming-hero.com/api/categories');
    const data = await res.json();
    // console.log(data);

    data.categories.forEach((category) => {
        // console.log(category);
        const btn = document.createElement('button');
        btn.className = "btn btn-outline w-full";
        btn.textContent = category.category_name;
        categoriesContainer.appendChild(btn);

    });

}
loadCategories();



async function loadPlants() {
    const res = await fetch('https://openapi.programming-hero.com/api/plants');
    const data = await res.json();
    console.log(data);

}
loadPlants();              