const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

//Add a task 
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

    //Mark a task as completed ----------
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.addEventListener("change", function() {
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
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

// Clicking the Add button adds a task
addTaskBtn.addEventListener("click", function(event) {
    event.preventDefault(); // stop the form from reloading the page
    addTask();
});

// Pressing Enter in the input also adds a task
if (taskForm) {
    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();
        addTask();
    });
}