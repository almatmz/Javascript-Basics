// PART 1
console.log("Name: Almat Muzdybay, Group: SE-2439");
alert("Hello, JavaScript World!");

function showVariables() {
  let name = "Almat";
  let age = 19;
  let isStudent = true;
  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Is student:", isStudent);

  let a = 10,
    b = 5;
  console.log("Sum:", a + b);
  console.log("Difference:", a - b);
  console.log("Product:", a * b);
  console.log("Quotient:", a / b);

  let greeting = "Hello, " + name + "!";
  console.log(greeting);
  alert("Check console for variable results!");
}

// PART 2
function changeText() {
  document.getElementById("text").innerText = "The text has been changed!";
}

function changeColor() {
  document.getElementById("box").style.backgroundColor = "lightblue";
}

function changeFontSize() {
  document.getElementById("box").style.fontSize = "20px";
}

function addItem() {
  const li = document.createElement("li");
  li.textContent = "New Item";
  document.getElementById("myList").appendChild(li);
}

function removeItem() {
  const list = document.getElementById("myList");
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
}

// PART 3
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "green";
});
hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "orange";
});

const input = document.getElementById("liveInput");
const display = document.getElementById("display");
input.addEventListener("keyup", () => {
  display.textContent = input.value;
});

document.getElementById("myForm").addEventListener("submit", function (event) {
  const name = document.getElementById("nameField").value.trim();
  const email = document.getElementById("emailField").value.trim();
  const password = document.getElementById("passwordField").value.trim();
  const error = document.getElementById("error");

  if (!name || !email || !password) {
    event.preventDefault();
    error.textContent = "All fields are required!";
  } else {
    error.textContent = "";
    alert("Form submitted successfully!");
  }
});

// PART 4 – To-Do List Project
let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return alert("Please enter a task!");
  tasks.push(taskText);
  renderTasks();
  input.value = "";
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span onclick="toggleComplete(this)">${task}</span>
      <button onclick="deleteTask(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function toggleComplete(span) {
  span.style.textDecoration =
    span.style.textDecoration === "line-through" ? "none" : "line-through";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
