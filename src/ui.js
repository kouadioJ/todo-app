export function renderList(container, tasks) {
  container.innerHTML = "";

  if (tasks.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "Aucune tâche pour le moment.";
    container.append(message);
    return;
  }

  const list = document.createElement("ul");
  list.className = "task-list";

  for (const task of tasks) {
    list.append(renderTask(task));
  }

  container.append(list);
}

function renderTask(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "task task--completed" : "task";

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const text = document.createElement("span");
  text.className = "task__text";
  text.textContent = task.text;

  label.append(checkbox, text);
  item.append(label);

  return item;
}
