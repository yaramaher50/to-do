const input = document.querySelector("input");
const btn = document.querySelector("button");
const taskContainer = document.querySelector(".todo-app");
const main = document.querySelector(".main");
const sun = document.querySelector(".ri-sun-fill");
const moon = document.querySelector(".ri-moon-fill");

let isLightMode = false; // الحالة الحالية: غامق

btn.addEventListener("click", function () {
  const task = document.createElement("div");
  task.className = "task";
  task.innerHTML = `
    <div class='name'>
      <i class="ri-checkbox-circle-line"></i>
      <i class="ri-checkbox-blank-circle-line"></i>
      <p>${input.value}</p>
    </div>
    <i class="ri-close-circle-line"></i>
  `;

  const checking = task.querySelector(".ri-checkbox-blank-circle-line");
  checking.addEventListener("click", function () {
    const show = task.querySelector(".ri-checkbox-circle-line");
    const p = task.querySelector("p");
    show.style.display = "block";
    p.style.textDecoration = "line-through";
  });

  const removeBtn = task.querySelector(".ri-close-circle-line");
  removeBtn.addEventListener("click", function () {
    task.remove();
  });

  // تطبيق الألوان حسب الوضع
  if (isLightMode) {
    task.style.setProperty("background-color", "white", "important");
    task.style.setProperty("color", "black", "important");
  } else {
    task.style.setProperty("background-color", "#25273c", "important");
    task.style.setProperty("color", "white", "important");
  }

  taskContainer.appendChild(task);
});

// زر الشمس (الوضع الفاتح)
sun.addEventListener("click", function () {
  sun.style.display = "none";
  moon.style.display = "block";
  isLightMode = true;

  main.style.background = "url('./bg-desktop-light.jpg') no-repeat ";

  input.style.setProperty("background-color", "white", "important");
  input.style.setProperty("color", "black", "important");

  const allTasks = taskContainer.querySelectorAll(".task");
  allTasks.forEach((task) => {
    task.style.setProperty("background-color", "white", "important");
    task.style.setProperty("color", "black", "important");
  });
});

// زر القمر (الوضع الغامق)
moon.addEventListener("click", function () {
  moon.style.display = "none";
  sun.style.display = "block";
  isLightMode = false;

  main.style.background = "url('./bg-desktop-dark.jpg') no-repeat";
  input.style.setProperty("background-color", "#25273c", "important");
  input.style.setProperty("color", "white", "important");

  const allTasks = taskContainer.querySelectorAll(".task");
  allTasks.forEach((task) => {
    task.style.setProperty("background-color", "#25273c", "important");
    task.style.setProperty("color", "white", "important");
  });
});
