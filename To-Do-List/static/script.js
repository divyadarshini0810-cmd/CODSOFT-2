const API_URL = "http://127.0.0.1:5000";

// load tasks when page opens
window.onload = loadTasks;

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task: task })
    })
    .then(res => res.json())
    .then(data => {
        input.value = "";
        displayTasks(data.tasks);
    });
}

function loadTasks() {
    fetch(`${API_URL}/tasks`)
        .then(res => res.json())
        .then(data => {
            displayTasks(data.tasks);
        });
}

function displayTasks(tasks) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task;
        list.appendChild(li);
    });
}