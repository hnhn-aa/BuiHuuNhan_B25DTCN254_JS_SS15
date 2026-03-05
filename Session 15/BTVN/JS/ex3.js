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
        <button class="delete-btn">Xóa</button>
        </li>
        `;
        
        productListElement.appendChild(productDiv);
    });
}

renderListProduct(products);

productListElement.addEventListener("click", (event) => {

    let clickedElement = event.target;

    let isDeleteButton = clickedElement.classList.contains("delete-btn");

    if (isDeleteButton) {
        let userConfirm = confirm("Bạn có chắc muốn xóa sản phẩm này?");
        if (userConfirm) {
            let productDiv = clickedElement.closest("div");
            productDiv.remove();
        }
    }
});