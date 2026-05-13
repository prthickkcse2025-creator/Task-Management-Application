const form = document.getElementById("loginForm")

form.addEventListener("submit", (e) => {

  e.preventDefault()

  const email =
    document.getElementById("email").value

  const password =
    document.getElementById("password").value

  const role =
    document.getElementById("role").value

  // STORED DATA
  const storedEmail =
    localStorage.getItem("email")

  const storedPassword =
    localStorage.getItem("password")

  const storedRole =
    localStorage.getItem("role")

  // VALIDATION
  if (
    email === storedEmail &&
    password === storedPassword &&
    role === storedRole
  ) {

    // SAVE CURRENT ROLE
    localStorage.setItem("currentRole", role)

    // REDIRECT
    if (role === "School Student") {

      window.location.href =
        "../student/student-dashboard.html"

    }

    else if (role === "College Student") {

      window.location.href =
        "../college/college-dashboard.html"

    }

    else if (role === "Working Professional") {

      window.location.href =
        "../work/work-dashboard.html"

    }

  }

  else {

    alert("Invalid Credentials")

  }

})