const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Add a task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        taskInput.focus();
        return;
    }

    taskList.appendChild(createTaskItem(text));
    taskInput.value = "";
    taskInput.focus();
}

// Build one task: <li class="task-item"> checkbox + text + delete button
function createTaskItem(text) {
    const li = document.createElement("li");
    li.className = "task-item";

    // Mark a task as completed
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.setAttribute("aria-label", "Mark task as completed");
    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed", checkbox.checked);
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = text;

    // Delete a task
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-task-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

// Clicking Add Task or pressing Enter submits the form and adds a task
taskForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    addTask();
});