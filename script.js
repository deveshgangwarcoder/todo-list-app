function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerText = taskText;

  // complete task
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.className = "delete";

  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
