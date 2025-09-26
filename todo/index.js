document.addEventListener("DOMContentLoaded", () => {
  var taskInput = document.getElementById("task-input");

  var addTaskBtn = document.getElementById("add-task-button");

  var taskList = document.getElementById("task-list");

  var emptyImage = document.querySelector(".empty-image");

  var todosContainer = document.querySelector("todos-container");

  var progressBar = document.getElementById("progress");

  var progressNumbers = document.getElementById("numbers");

  var toggleEmptyState = () => {
    emptyImage.style.display =
      taskList.children.length === 0 ? "block" : "none";
    todosContainer.style.width = taskList.children.length > 0 ? "100%" : "50%";
  };

  var updateProgress = (checkCompletion = true) => {
    var totalTasks = taskList.children.length;
    var completedTasks = taskList.querySelectorAll('.checkbox:checked').length;

    progressBar.style.width = totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%';
    progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;

    if(checkCompletion && totalTasks > 0 && completedTasks === totalTasks){
      confetti();
    }
  };
  var saveTaskToLocalStorage = () => {
    var tasks = Array.form(taskList.querySelectorAll('li')).map(li => ({
      txt: li.querySelector('span').textContent,
      completed: li.querySelector('.checkbox').checked
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks));
  };

  var loadTasksFromLocalStorage = () => {
    var savedTask = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTask.forEach(({text , completed}) => addTask(text, completed, false));
    toggleEmptyState();
    updateProgress();
  }

  var addTask = (text, completed = false, checkCompletion = true) => {
    var taskText = text || taskInput.value.trim();
    if (!taskText) {
      return;
    }

    var li = document.createElement("li");
    li.innerHTML = `
    <input type="checkbox" class="checkbox" ${completed ? "checked" : ""} />
    
    <span>${taskText}</span>
    <div class="task-buttons">
      <button class="edit-button"><i class="fa-solid fa-pen"></i></button>
      <button class="delete-button"><i class="fa-solid fa-trash"></i></button>
    </div>
    `;

    var checkbox = li.querySelector(".checkbox");

    var editButton = li.querySelector(".edit-button");

    if (completed) {
      li.classList.add("completed");
      editButton.disabled = true;
      editButton.style.opacity = "0.5";
      editButton.style.pointerEvents = "none";
    }

    checkbox.addEventListener("change", () => {
      var isChecked = checkbox.checked;
      li.classList.toggle("completed", isChecked);
      editButton.disabled = isChecked;
      editButton.style.opacity = isChecked ? "0.5" : "1";
      editButton.style.pointerEvents = isChecked ? "none" : "auto";
      updateProgress();
      saveTaskToLocalStorage();
    });

    editButton.addEventListener("click", () => {
      if (!checkbox.checked) {
        taskInput.value = li.querySelector("span").textContent;
        li.remove();
        toggleEmptyState();
        updateProgress(false);
        saveTaskToLocalStorage();
      }
    });

    li.querySelector(".delete-button")
    .addEventListener("click", () => {
      li.remove();
      toggleEmptyState();
      updateProgress();
      saveTaskToLocalStorage();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    toggleEmptyState();
    updateProgress(checkCompletion);
    saveTaskToLocalStorage();
  };

  addTaskBtn.addEventListener("click", () => addTask());
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });
  loadTasksFromLocalStorage();
});

var confetti = () => {
 const count = 100,
   defaults = {
     origin: { y: 1 },
   };

 function fire(particleRatio, opts) {
   confetti(
     Object.assign({}, defaults, opts, {
       particleCount: Math.floor(count * particleRatio),
     })
   );
 }

 let y = 1;
 const interval =setInterval(() =>  {
  fire(0.2, { spread: 60, starVelocity: 30, scalar: 0.8, origin: { y }});
  fire(0.1, { spread: 120, starVelocity: 55, scalar: 1.2 });
  y -= 0.05;
  if(y <= 0.3) clearInterval(interval);
 }, 8); 
};