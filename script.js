document.addEventListener("DOMContentLoaded", function onDomReady() {
  var alertButton = document.getElementById("alertButton");
  if (!alertButton) {
    return;
  }

  alertButton.addEventListener("click", function onAlertClick() {
    alert("Hello! JavaScript is working. 🎉");
  });
});


