const toggle = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-icon");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
      icon.classList.remove("fa-solid fa-circle-user");
      icon.classList.add("fa-light fa-circle-user");
  } else {
      icon.classList.remove("fa-light fa-circle-user");
      icon.classList.add("fa-solid fa-circle-user");
  }
});


const editButtons = document.querySelectorAll(".edit-btn, .center-edit-btn");

editButtons.forEach(button => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-target");
    const targetElement = document.getElementById(targetId);

    if (button.textContent === "Edit") {
      targetElement.setAttribute("contenteditable", "true");
      targetElement.focus();
      button.textContent = "Save";
    } else {
      targetElement.setAttribute("contenteditable", "false");
      button.textContent = "Edit";
      
      localStorage.setItem(targetId, targetElement.innerHTML);
    }
  });

  const savedContent = localStorage.getItem(button.getAttribute("data-target"));
  if (savedContent) {
    document.getElementById(button.getAttribute("data-target")).innerHTML = savedContent;
  }
});
