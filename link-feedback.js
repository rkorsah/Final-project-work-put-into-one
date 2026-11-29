const projectLinks = document.querySelectorAll(".project-card");
const linkStatus = document.getElementById("link-status");
let statusTimer;

function showLinkStatus(projectName) {
  linkStatus.textContent = `Opening ${projectName}...`;
  linkStatus.classList.add("is-visible");

  clearTimeout(statusTimer);
  statusTimer = setTimeout(function () {
    linkStatus.classList.remove("is-visible");
  }, 3000);
}

projectLinks.forEach(function (projectLink) {
  projectLink.addEventListener("click", function () {
    const projectName = projectLink.querySelector("h3").textContent;

    projectLink.classList.add("is-opening");
    showLinkStatus(projectName);

    setTimeout(function () {
      projectLink.classList.remove("is-opening");
    }, 700);
  });
});
