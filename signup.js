const form = document.getElementById("signupForm")

form.addEventListener("submit", (e) => {

  e.preventDefault()

  const name = document.getElementById("name").value

  const email = document.getElementById("email").value

  const password = document.getElementById("password").value

  const confirmPassword =
    document.getElementById("confirmPassword").value

  const role = document.getElementById("role").value

  // PASSWORD CHECK
  if (password !== confirmPassword) {

    alert("Passwords do not match")

    return
  }

  // STORE USER TEMPORARILY
  localStorage.setItem("email", email)
  localStorage.setItem("password", password)
  localStorage.setItem("role", role)

  alert("Account Created Successfully")

  // REDIRECT TO LOGIN
  window.location.href = "login.html"

})