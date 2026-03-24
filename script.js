let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Save to local storage
function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
function addTask(){

let title = document.getElementById("title").value;
let desc = document.getElementById("desc").value;
let date = document.getElementById("date").value;

if(title === "") return alert("Enter task title");

tasks.push({
title,
desc,
date,
completed:false
});

saveTasks();
displayTasks();
clearInputs();
}

// Clear inputs
function clearInputs(){
document.getElementById("title").value="";
document.getElementById("desc").value="";
document.getElementById("date").value="";
}

// Display tasks
function displayTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

if(filter==="completed" && !task.completed) return;
if(filter==="pending" && task.completed) return;

let li = document.createElement("li");

li.innerHTML=`
<div>
<b>${task.title}</b><br>
${task.desc}<br>
Due: ${task.date || "No date"}
</div>

<div class="actions">
<input type="checkbox" ${task.completed ? "checked":""} onclick="toggleTask(${index})">

<button class="edit" onclick="editTask(${index})">Edit</button>

<button class="delete" onclick="deleteTask(${index})">Delete</button>
</div>
`;

if(task.completed){
li.classList.add("completed");
}

list.appendChild(li);

});
}

// Toggle complete
function toggleTask(index){
tasks[index].completed = !tasks[index].completed;
saveTasks();
displayTasks();
}

// Delete task
function deleteTask(index){
tasks.splice(index,1);
saveTasks();
displayTasks();
}

// Edit task
function editTask(index){

let newTitle = prompt("Edit title", tasks[index].title);
let newDesc = prompt("Edit description", tasks[index].desc);

if(newTitle !== null){
tasks[index].title = newTitle;
tasks[index].desc = newDesc;
}

saveTasks();
displayTasks();
}

// Filter tasks
function filterTasks(type){
filter = type;
displayTasks();
}

// Reminder (checks every 1 minute)
setInterval(()=>{
let today = new Date().toISOString().split("T")[0];

tasks.forEach(task=>{
if(task.date === today && !task.completed){
alert("Reminder: " + task.title + " is due today!");
}
});
}, 60000);

// Initial load
displayTasks();