const addBtn = document.querySelector(".addbtn");
const modal = document.querySelector("#taskModal");
const closeBtn = document.querySelector(".cancelbtn");

const themebtn = document.querySelector("#themebtn");
console.log(themebtn);

const form = document.querySelector("form");
const taskDiv = document.querySelector(".task-container");

const taskArr = JSON.parse(localStorage.getItem("tasks")) || [];

let updateIndex = null;

const allCount = document.querySelector("#allCount");
const todoCount = document.querySelector("#todoCount");
const progressCount = document.querySelector("#progressCount");
const completeCount = document.querySelector("#completeCount");

const totalTask = document.querySelector("#totalTask");
const clearbtn = document.querySelector(".clearbtn");

const pipelineBtn = document.querySelector("#pipelineBtn");
const pipelineModal = document.querySelector("#pipelineModal");
const closePipeline = document.querySelector("#closePipeline");

let ui = () => {
  taskDiv.innerHTML = "";
  taskArr.forEach((elem, index) => {
    taskDiv.innerHTML += `<div class="task-card">

        <div class="task-left">
             <input
            type="checkbox"
            ${elem.status === "completed" ? "checked" : ""}
            onchange="toggleStatus(${index})"
        >

            <div class="task-info">
                <h3>${elem.title}</h3>
                <p>Discription: ${elem.description}</p>
                <p>Due Date: ${elem.date}</p>
            </div>
        </div>

        <div class="task-right">

             <span class="status ${elem.status}">
            ${
              elem.status === "completed"
                ? "Completed"
                : elem.status === "progress"
                  ? "In Progress"
                  : "To Do"
            }
        </span>

            <i onclick="updateTask('${elem.title}')" class="ri-edit-line edit "></i>

            <i onclick="deleteTask('${index}')" class="ri-delete-bin-line delete"></i>

        </div>

    </div>`;
  });

  totalTask.textContent = taskArr.length;
  updateCounts();
};

addBtn.addEventListener("click", () => {

  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});


form.addEventListener("submit", (event) => {
  event.preventDefault();
  let title = event.target[0].value;
  let description = event.target[1].value;
  let status = event.target[2].value;
  let date = event.target[3].value;

  if (
    title.trim() === "" ||
    description.trim() === "" ||
    status.trim() === "" ||
    date.trim() === ""
  ) {
    alert("Please fill all the fields");
    return;
  }

  let obj = {
    title,
    description,
    status,
    date,
  };

  if (updateIndex != null) {
    taskArr[updateIndex] = obj;
    updateIndex = null;
    localStorage.setItem("tasks", JSON.stringify(taskArr));
  } else {
    taskArr.push(obj);
    localStorage.setItem("tasks", JSON.stringify(taskArr));
  }

  ui();

  console.log(taskArr);

  form.reset();
  modal.style.display = "none";
});
ui();

const updateTask = (name) => {
  modal.style.display = "flex";
  let task = taskArr.find((elem) => elem.title === name);
  updateIndex = taskArr.findIndex((elem) => elem.title === name);

  form[0].value = task.title;
  form[1].value = task.description;
  form[2].value = task.status;
  form[3].value = task.date;
};

const deleteTask = (index) => {
  taskArr.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(taskArr));
  ui();
};

clearbtn.addEventListener("click", () => {
  taskArr.length = 0;
  localStorage.setItem("tasks", JSON.stringify(taskArr));
  ui();
});

function updateCounts() {
  allCount.textContent = taskArr.length;

  let todo = 0;
  let progress = 0;
  let complete = 0;

  taskArr.forEach((task) => {
    if (task.status === "todo") {
      todo++;
    } else if (task.status === "progress") {
      progress++;
    } else if (task.status === "completed") {
      complete++;
    }
  });
  todoCount.textContent = todo;
  progressCount.textContent = progress;
  completeCount.textContent = complete;
}

function toggleStatus(index) {
  if (taskArr[index].status === "completed") {
    taskArr[index].status = "todo";
  } else {
    taskArr[index].status = "completed";
  }

  localStorage.setItem("tasks", JSON.stringify(taskArr));

  ui();
}

pipelineBtn.addEventListener("click", () => {
  pipelineModal.classList.add("active");
});

closePipeline.addEventListener("click", () => {
  pipelineModal.classList.remove("active");
});

// Close when clicking outside

pipelineModal.addEventListener("click", (e) => {
  if (e.target === pipelineModal) {
    pipelineModal.classList.remove("active");
  }
});

// Load theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  document.body.dataset.theme = "dark";
  themebtn.innerHTML = "☀️ Light Mode";
} else {
  document.body.dataset.theme = "light";
  themebtn.innerHTML = "🌙 Dark Mode";
}

// Change theme
themebtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    document.body.dataset.theme = "dark";
    themebtn.innerHTML = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    document.body.dataset.theme = "light";
    themebtn.innerHTML = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// input.value → Gets or sets the CURRENT value entered by the user.
// input.getAttribute("value") → Gets the ORIGINAL value written in the HTML attribute.
// Example: If the user changes the input text, .value changes but getAttribute("value") remains the same.

// Event Delegation:
// A single event listener is added to the parent element
// to handle events for all current and future child elements.

// Event Bubbling:
// Event travels from Child → Parent.
// It is the default behavior of addEventListener().

// Event Capturing:
// Event travels from Parent → Child.
// Enable it using addEventListener("click", handler, true).
