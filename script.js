const todoList = document.getElementById("todo-list");
const titleInput = document.getElementById("todo-title");
const descriptionInput = document.getElementById("todo-description");
const addButton = document.getElementById("add-button");

const todos = [
  {
    title: "todo1",
    description: "這是 todo1 的描述。點擊名稱可以展開或收合描述。",
    checked: false,
  },
  {
    title: "todo2",
    description: "這是 todo2 的描述。可以在右邊紅色刪除按鈕移除項目。",
    checked: false,
  },
];

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.checked;
    checkbox.addEventListener("change", () => {
      todo.checked = checkbox.checked;
    });

    const content = document.createElement("div");
    content.className = "todo-item-content";
    content.addEventListener("click", (event) => {
      if (event.target.tagName.toLowerCase() === "button" || event.target === checkbox) {
        return;
      }
      item.classList.toggle("open");
    });

    const title = document.createElement("p");
    title.className = "todo-item-title";
    title.textContent = todo.title;

    const description = document.createElement("p");
    description.className = "todo-item-description";
    description.textContent = todo.description;

    content.appendChild(title);
    content.appendChild(description);

    const actions = document.createElement("div");
    actions.className = "todo-item-actions";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "刪除";
    deleteButton.addEventListener("click", () => {
      todos.splice(index, 1);
      renderTodos();
    });

    actions.appendChild(deleteButton);

    item.appendChild(checkbox);
    item.appendChild(content);
    item.appendChild(actions);

    todoList.appendChild(item);
  });
}

addButton.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title) {
    titleInput.focus();
    return;
  }

  todos.push({ title, description, checked: false });
  titleInput.value = "";
  descriptionInput.value = "";
  renderTodos();
});

renderTodos();
