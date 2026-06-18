const taskInput = document.querySelector("#taskInput");
const category = document.querySelector("#category");
const addTaskBtn = document.querySelector("#addTask");
const taskContainer = document.querySelector("#taskContainer");
const themeBtn = document.querySelector("#themeBtn");

let id = 1;

/* ==========================
   CREATE TASK
========================== */

addTaskBtn.addEventListener("click", () => {

  const taskValue = taskInput.value.trim();

  if(taskValue === "") return;

  const taskCard = document.createElement("div");

  taskCard.classList.add("task-card");

  taskCard.setAttribute("data-id", id);
  taskCard.setAttribute("data-status","pending");
  taskCard.setAttribute("data-category", category.value);

  const title = document.createElement("h3");
  const titleText = document.createTextNode(taskValue);

  title.append(titleText);

  const cat = document.createElement("p");
  cat.textContent = `Category: ${category.value}`;

  const status = document.createElement("p");
  status.textContent = "Status: Pending";

  const btnWrapper = document.createElement("div");
  btnWrapper.classList.add("task-buttons");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("complete");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");

  btnWrapper.append(editBtn);
  btnWrapper.append(completeBtn);
  btnWrapper.append(deleteBtn);

  taskCard.append(title);
  taskCard.append(cat);
  taskCard.append(status);
  taskCard.append(btnWrapper);

  taskContainer.prepend(taskCard);

  taskInput.value = "";

  id++;
});

/* ==========================
   EVENT DELEGATION
========================== */

taskContainer.addEventListener("click",(e)=>{

  const task = e.target.closest(".task-card");

  if(!task) return;

  if(e.target.classList.contains("delete")){

    task.remove();

  }

  if(e.target.classList.contains("complete")){

    task.dataset.status = "completed";

    task.classList.add("completed");

    const status = task.querySelectorAll("p")[1];

    status.textContent = "Status: Completed";
  }

  if(e.target.classList.contains("edit")){

    const heading = task.querySelector("h3");

    const input = document.createElement("input");

    input.value = heading.textContent;

    heading.replaceWith(input);

    input.focus();

    input.addEventListener("blur",()=>{

      const newHeading = document.createElement("h3");

      newHeading.textContent = input.value;

      input.replaceWith(newHeading);

    });

  }

});

/* ==========================
   ATTRIBUTES DEMO
========================== */

console.log(taskContainer.hasAttribute("id"));

console.log(
  taskContainer.getAttribute("id")
);

/* ==========================
   THEME TOGGLE
========================== */

themeBtn.addEventListener("click",()=>{

  const html = document.documentElement;

  if(html.dataset.theme === "dark"){

    html.dataset.theme = "light";

    html.setAttribute(
      "data-theme",
      "light"
    );

  }
  else{

    html.dataset.theme = "dark";

    html.setAttribute(
      "data-theme",
      "dark"
    );

  }

});

/* ==========================
   BUBBLING
========================== */

const grandparent =
document.querySelector("#grandparent");

const parent =
document.querySelector("#parent");

const child =
document.querySelector("#child");

grandparent.addEventListener("click",()=>{

  console.log("Grandparent Bubble");

});

parent.addEventListener("click",()=>{

  console.log("Parent Bubble");

});

child.addEventListener("click",()=>{

  console.log("Child Bubble");

});

/* ==========================
   CAPTURING
========================== */

grandparent.addEventListener(
  "click",
  ()=>{
    console.log("Grandparent Capture");
  },
  true
);

parent.addEventListener(
  "click",
  ()=>{
    console.log("Parent Capture");
  },
  true
);

child.addEventListener(
  "click",
  ()=>{
    console.log("Child Capture");
  },
  true
);