let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const addBtn = document.querySelector("#addBtn");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

if (addBtn) {
    addBtn.addEventListener("click", function () {
        let taskText = taskInput.value;

        if (taskText === "") {
            return;
        }

        tasks.push({
            text: taskText,
            completed: false
        });

        localStorage.setItem("tasks", JSON.stringify(tasks));

        window.location.href = "tasks.html";
    });
}

if (taskList) {
    showTasks();
}

function showTasks() {
    taskList.innerHTML = "";
    let totalTasks = tasks.length;
let doneTasks = tasks.filter(function(task) {
    return task.completed;
}).length;
let leftTasks = totalTasks - doneTasks;

document.querySelector("#totalTasks").textContent = totalTasks;
document.querySelector("#doneTasks").textContent = doneTasks;
document.querySelector("#leftTasks").textContent = leftTasks;

    tasks.forEach(function (task, index) {
        let card = document.createElement("div");
        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }

       card.innerHTML = `
    <span>${task.completed ? "☑" : "☐"} ${task.text}</span>
    <button class="delete-btn">🗑️</button>
`;
let deleteBtn = card.querySelector(".delete-btn");

deleteBtn.addEventListener("click", function (event) {

    event.stopPropagation();

    let confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        showTasks();
    }
});
        card.addEventListener("click", function () {
            task.completed = !task.completed;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        });

        card.addEventListener("contextmenu", function (event) {
            event.preventDefault();

            let confirmDelete = confirm("Are you sure you want to delete this task?");

            if (confirmDelete) {
                tasks.splice(index, 1);
                localStorage.setItem("tasks", JSON.stringify(tasks));
                showTasks();
            }
        });

        taskList.appendChild(card);
    });
}

