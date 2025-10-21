// DOMContentLoaded - запуск после полной загрузки dom страницы
document.addEventListener("DOMContentLoaded", loadDom);

function loadDom() {
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    return tasks;
  }

  // let tasks = [];
  const tasks = loadTasks();

  function renderTasks() {
    const tasksHtml = tasks
      .map((task) => {
        return `<li class="task">
              <input type="checkbox" ${task.completed ? "checked" : ""}/>
              <span>${task.text}</span>
              <button class="deleteBtn">удалить</button>
            </li>`;
      })
      .join("");

    taskList.innerHTML = tasksHtml;

    // удаление
    taskList.querySelectorAll(".deleteBtn").forEach((btn, index) => {
      btn.addEventListener("click", () => {
        // tasks = tasks.filter((task) => task.id !== tasks[index].id);
        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
      });
    });

    // изменение checkbox
    taskList
      .querySelectorAll("input[type='checkbox']")
      .forEach((checkbox, i) => {
        checkbox.addEventListener("change", (event) => {
          tasks[i].completed = event.target.checked;

          saveTasks();
          renderTasks();
        });
      });
  }

  // создание
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = taskInput.value.trim();
    if (taskText) {
      const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
      };
      tasks.push(newTask);
      taskInput.value = "";

      saveTasks();
      renderTasks();
    }
  });

  // запуск по умолчанию
  renderTasks();
}
