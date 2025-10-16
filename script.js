function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("pass").value;

  if (name === "" || email === "" || pass === "") {
    alert("All fields are required!");
    return false;
  } else {
    document.getElementById("result").innerText =
      "Registration Successful for " + name + "!";
    return false; // stop page reload
  }
}
