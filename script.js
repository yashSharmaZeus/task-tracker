let tasks = JSON.parse(localStorage.getItem('task')) || [];
let g_id = 0;

if (tasks.length > 0) {
    g_id = Math.max(...tasks.map(task => task.id)) + 1;
}

document.getElementById('task-add').addEventListener("click", () => { addTask() });
document.getElementById("task-status").addEventListener("change", () => { checkTask() });

function saveTask() {
    localStorage.setItem('task', JSON.stringify(tasks));
}

function createElementDOM(task) {
    let taskDiv = document.createElement("div");
    taskDiv.classList.add('task');
    taskDiv.id = task.id;
    if (task.stat) taskDiv.classList.add("completed");

    let taskInfo = document.createElement("div");
    taskInfo.classList.add("task-detail");

    let name = document.createElement("h3");
    name.textContent = task.name;
    taskInfo.appendChild(name);

    let desc = document.createElement("p");
    desc.textContent = task.detail;
    taskInfo.appendChild(desc);

    taskDiv.appendChild(taskInfo);

    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    if (task.stat) checkBox.checked = true;
    checkBox.addEventListener("change", () => { changeState(task.id) });
    taskDiv.appendChild(checkBox);

    let del = document.createElement("input");
    del.type = "button";
    del.value = "Delete";
    del.addEventListener("click", () => { deleteTask(task.id) });

    taskDiv.appendChild(del);

    return taskDiv;
}

function addTask() {
    let task_value = document.getElementById('task-input').value;
    let task_detail_value = document.getElementById('task-detail').value;
    let taskElement = document.getElementById("task-container");
    let msgElement = document.getElementById("msg");

    if (!task_value || !task_detail_value) {
        alert("Enter Valid Input");
        return;
    }

    let task = {
        id: g_id,
        name: task_value,
        detail: task_detail_value,
        stat: false
    }

    if (msgElement) msgElement.remove();

    tasks.push(task);

    let newTaskDiv = createElementDOM(task);
    taskElement.prepend(newTaskDiv);
    g_id++;
    document.getElementById('task-input').value = "";
    document.getElementById('task-detail').value = "";

    saveTask();
}

function renderTasks(tasks) {
    let taskContainer = document.getElementById("task-container");
    taskContainer.innerHTML = "";

    if (tasks.length > 0) {
        tasks.forEach(task => {
            let TaskDiv = createElementDOM(task);
            if (task.stat) {
                taskContainer.appendChild(TaskDiv);
            } else {
                taskContainer.prepend(TaskDiv);
            }
        });
    } else {
        let msg = document.createElement("h1");
        msg.id = "msg";
        msg.textContent = "No Task To Show";
        taskContainer.appendChild(msg);
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    document.getElementById(id).remove();

    if (tasks.length <= 0) {
        let msg = document.createElement("h1");
        msg.id = "msg";
        msg.textContent = "No Task To Show";
        document.getElementById("task-container").appendChild(msg);
    }

    saveTask();
}

function changeState(id) {
    let idx = tasks.findIndex(task => task.id == id);
    tasks[idx].stat = !tasks[idx].stat;
    saveTask();

    let completedTask = document.getElementById(id);
    if (tasks[idx].stat) {
        document.getElementById(id).remove();
        document.getElementById('task-container').appendChild(completedTask);
        document.getElementById(id).classList.toggle('completed');
    } else {
        document.getElementById(id).remove();
        document.getElementById('task-container').prepend(completedTask);
        document.getElementById(id).classList.toggle('completed');
    }

}

function checkTask() {
    let currentTaskView = document.getElementById('task-status').value;
    if (currentTaskView == 'Pending') {
        renderTasks(tasks.filter(task => task.stat === false));
    } else if (currentTaskView == 'Completed') {
        renderTasks(tasks.filter(task => task.stat === true));
    } else {
        renderTasks(tasks);
    }
}

renderTasks(tasks);