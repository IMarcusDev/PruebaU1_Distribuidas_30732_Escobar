const login = document.querySelector("#register-form");

login.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.querySelector("#username").value.trim();
  if (username !== "") {
    document.cookie = `username=${username}`;
    document.location.href = "/";
  } else {
    alert("Es necesario ingresar un nombre de usuario!");
  }
});
