const todoForm = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

todoForm.addEventListener("submit", function(event){
    event.preventDefault();
    const userInput = input.value.trim();
    if(userInput === ""){
        return;
    }
    const newTask = {
        id: Date.now(),
        text: userInput,
        completed: false
    }
    tasks.push(newTask);
    saveTasks();
    createTaskElement(newTask);
    input.value = "";
    input.focus();
});
todoList.addEventListener("click", function(event){
    const li = event.target.closest("li");
    if(!li) return;
    const id = Number(li.dataset.id);
    if(event.target.closest(".delete-btn")){
        li.remove();
        tasks = tasks.filter(t => t.id !== id);
    }else{
        li.classList.toggle("completed")
        const task = tasks.find(t => t.id === id);
        if(task) task.completed = !task.completed;
    }
    saveTasks();
});
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function createTaskElement(task){
    const li = document.createElement("li");
    li.dataset.id = task.id;

    if(task.completed){
        li.classList.add("completed");
    }

    const span = document.createElement("span");
    span.textContent = task.text;
    
    const button = document.createElement("button");
    button.textContent = "Excluir";
    button.classList.add("delete-btn");

    li.appendChild(span);
    li.appendChild(button);
    todoList.appendChild(li);
}
tasks.forEach(createTaskElement);