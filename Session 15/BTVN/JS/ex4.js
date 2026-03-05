const products = [
    {id: 1, name: "Bánh chưng", price: 150000},
    {id: 2, name: "Giò lụa", price: 180000},
    {id: 3, name: "Cành Đào", price: 500000},
    {id: 4, name: "Mứt Tết", price: 120000},
    {id: 5, name: "Bao Lì Xì", price: 25000},
    {id: 6, name: "Dưa Hấu Tết", price: 80000},
];

let productListElement = document.getElementById("product-list");
console.log(productListElement);

products.forEach((product) => {
    let productDiv = document.createElement("div");
    productDiv.className = "product";

    productDiv.innerHTML = `
        <li>
            Tên sản phẩm: ${product.name} - Giá tiền: ${product.price} VND  <button class="edit-price-btn">Sửa giá</button>
        </li>
    `;

    productListElement.appendChild(productDiv);
});

productListElement.addEventListener("click", (event) => {

    let clickedElement = event.target;

    if(clickedElement.classList.contains("edit-price-btn")){

        let newPrice = prompt("Nhập giá mới (VND):");

        if(newPrice !== null && newPrice !== ""){

            let liElement = clickedElement.parentElement;

            let text = liElement.firstChild.textContent;

            let name = text.split("-")[0];

            liElement.innerHTML = `
            ${name}- Giá tiền: ${newPrice} VND
            <button class="edit-price-btn">Sửa giá</button>
            `;
        }
    }

});