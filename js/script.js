console.log("It works!");

$(".faq-title").on("click", function () {
  $(".faq-description").each(function () {
    $(this).slideUp();
  });

  $(this).next().slideDown();
});

// const faqItems = document.getElementsByClassName("faq-item");

// Array.from(faqItems).forEach((element) => {
//   console.log(element);
//   element.addEventListener("click", function (e) {
//     console.log(e);
//     console.dir(this);

//     Array.from(faqItems).forEach((elem) => {
//       elem.querySelector(".faq-description").style.display = "none";
//     });

//     this.lastElementChild.style.display = "block";
//   });
// });

const TODOS = [];

const updateList = () => {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  TODOS.forEach((todo) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");
    span.innerText = todo.title;
    button.innerHTML = "&times;";
    button.setAttribute("data-todoid", todo.id);
    button.addEventListener("click", () => deleteTodo(todo.id));

    li.appendChild(span);
    li.appendChild(button);

    taskList.appendChild(li);
  });
};

const deleteTodo = (id) => {
  const idx = TODOS.findIndex((td) => td.id === id);
  TODOS.splice(idx, 1);

  updateList();
};

const form = document.getElementById("todo");
const input = document.getElementById("input");
const button = document.getElementById("button");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = input.value;

  const todo = {
    id: Date.now(),
    title: value,
    completed: false,
  };

  TODOS.push(todo);

  input.value = "";

  updateList();

  console.log("Submit", todo);
});
