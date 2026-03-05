const products = [
    {id: 1, name: "Bánh chưng", price: 150000},
    {id: 2, name: "Giò lụa", price: 180000},
    {id: 3, name: "Cành Đào", price: 500000},
    {id: 4, name: "Mứt Tết", price: 120000},
    {id: 5, name: "Bao Lì Xì", price: 25000},
    {id: 6, name: "Dưa Hấu Tết", price: 80000},
];

let productListElement = document.getElementById("product-list");

let renderListProduct = (listproduct) => {
    listproduct.forEach((product) => {
        let productDiv = document.createElement("div");
        productDiv.className = "product";
        
        productDiv.innerHTML = `
        <li>
        Tên sản phẩm: ${product.name} - Giá tiền: ${product.price} VND
        </li>
        `;
        
        productListElement.appendChild(productDiv);
    });
}

renderListProduct(products);

let createProduct = (event) => {

    event.preventDefault();

    let itemElement = document.getElementById("product-name");
    let priceElement = document.getElementById("product-price");

    let newName = itemElement.value;
    let newPrice = priceElement.value;

    let newProduct = {
        id: Date.now(),
        name: newName,
        price: newPrice,
    }
    
    products.push(newProduct);

    let liElement = document.createElement("li");
    liElement.className = "product-item";
    liElement.textContent = `Tên sản phẩm: ${newProduct.name} - Giá: ${newProduct.price} VND`;
    
    productListElement.appendChild(liElement);

    itemElement.value ="";
    priceElement.value ="";

}

let formElement = document.getElementById("product-form");
formElement.addEventListener("submit", createProduct);