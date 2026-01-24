let tasks = [];

// Add Task
function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let date = document.getElementById("dateInput").value;

    if (taskText === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    let task = {
        name: taskText,
        dueDate: date,
        completed: false
    };

    tasks.push(task);
    sortTasks();
    displayTasks(tasks);

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";
}

// Display
function displayTasks(arr) {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    arr.forEach((task, index) => {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onclick = () => toggleTask(index);

        let span = document.createElement("span");
        span.innerText = task.name + " (" + task.dueDate + ")";
        if (task.completed) span.className = "completed";

        let del = document.createElement("button");
        del.innerText = "X";
        del.onclick = () => deleteTask(index);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(del);

        list.appendChild(li);
    });
}

// Toggle
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    displayTasks(tasks);
}

// Delete
function deleteTask(i) {
    tasks.splice(i, 1);
    displayTasks(tasks);
}

// Filters
function showAll() {
    displayTasks(tasks);
}

function showCompleted() {
    let data = tasks.filter(t => t.completed);
    displayTasks(data);
}

function showPending() {
    let data = tasks.filter(t => !t.completed);
    displayTasks(data);
}

// Sort
function sortTasks() {
    tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}
