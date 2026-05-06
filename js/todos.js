const toDoInput = document.querySelector(".addToDo input");
const addToDoBtn = document.querySelector(".addToDo button");
const toDoList = document.querySelector(".toDoList");

let todos = [];

const paintToDos = (e) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = e;
    const div = document.createElement("div");
    const button = document.createElement("button");
    button.textContent = "Check";
    button.className = "completeToDo";
    button.addEventListener("click", deleteToDo);
    if (e !== "") {
        div.appendChild(button);
        li.appendChild(span);
        li.appendChild(div);
        toDoList.appendChild(li);
        todos.push(e);
    }
    saveToDos();
}

const deleteToDo = (e) => {
    e.target.parentElement.parentElement.remove();
    if (toDoList.childElementCount === 0) {
        toDoList.classList.add("hide");
    };
    const deletedToDo = e.target.parentElement.parentElement.children[0].textContent;
    todos = todos.filter((e) => e !== deletedToDo);
    saveToDos();
}

addToDoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    paintToDos(toDoInput.value);
    toDoInput.value = "";
    if (toDoList.childElementCount !== 0) {
        toDoList.classList.remove("hide");
    }
})

const saveToDos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

const loadToDos = () => {
    const savedToDos = JSON.parse(localStorage.getItem("todos"));
    if (savedToDos.length > 0) {
        savedToDos.forEach((e) => paintToDos(e));
        toDoList.classList.remove("hide");
    }
}

loadToDos();
