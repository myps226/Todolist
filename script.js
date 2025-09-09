const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh
    const taskText = input.value.trim();

    if (taskText !== "") {
        addTask(taskText);
        input.value = ""; // clear input
    }
});

function addTask(text) {
    const li = document.createElement("li");

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // task text
    const span = document.createElement("span");
    span.textContent = text;

    // event: when checkbox clicked
    checkbox.addEventListener("change", function () {
        li.classList.toggle("done");
    });

    // append
    li.appendChild(checkbox);
    li.appendChild(span);
    list.appendChild(li);
}
