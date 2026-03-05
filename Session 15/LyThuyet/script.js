console.log("Hello world");

let todos = [
    {id: 0, name: "Chơi game", isDone: true},
    {id: 1, name: "Nghe nhạc", isDone: false},
    {id: 2, name: "Xem phim", isDone: true},
];

// CRUD

// Read: đổ hết dữ liệu tên công việc ra giao diện HTML
let renderData = () => {
    // Lấy element thẻ cha chứa dữ liệu
    
    let listElement = document.getElementsByClassName("listMenu")[0];
    
    // clear dữ liệu cũ 
    listElement.innerHTML = ``;
    
    todos.forEach((todo) => {
        // createElement : Tạo ra thẻ mới trong HTML
        let itemElement = document.createElement("li");

        itemElement.innerHTML = `<div style = "padding : 20px">
${todo.name}
<button onclick="handleUpdateTodo(${todo.id})">Chỉnh sửa</button>
<button>delete</button>
<div> `;
        listElement.appendChild(itemElement);
    })
    
    // appendChild : Thêm vào DOM
    
}

renderData();

// Create : Thêm công việc

let handkeAddTodo = () => {
    let inputElement = document.getElementById("input_todo");

    let newName = inputElement.value.trim();
    let newTodo = {
        id: Date.now(),
        name: newName,
        isDone: false,
    };
    todos.push(newTodo);
    renderData();
    inputElement.value = ``;
};

// Event: Sự kiện
let buttonAddElement = document.getElementsByTagName("button")[0];
buttonAddElement.addEventListener("click",handkeAddTodo);

let inputElement = document.getElementById("input_todo");

inputElement.addEventListener("keydown", (e) => {
    if(e.key == "Enter"){
        handkeAddTodo();
    };
});

// Update

let handleUpdateTodo = (idTodo) => {
    let todo = todos.find((todo) => {
        return todo.id = idTodo;
    });
    inputElement.value = todo.name;

    buttonAddElement.innerText = "Cập nhật công việc";
};
