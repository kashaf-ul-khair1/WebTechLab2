const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const topicSelect = document.getElementById("topic");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  localStorage.setItem("visitorName", nameInput.value);
  localStorage.setItem("visitorTopic", topicSelect.value);
  alert("Thanks, " + nameInput.value + "! Saved locally.");
});