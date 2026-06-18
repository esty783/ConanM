const find = () => {
    let userArr = JSON.parse(localStorage.getItem("userArr")) ? JSON.parse(localStorage.getItem("userArr")) : []
    const firstname = document.querySelector("#firstname").value
    const lastname = document.querySelector("#l_name").value
    const password = document.querySelector("#password").value
    const form = document.querySelector("form")
    form.addEventListener("submit", (event) => {
        event.preventDefault()

        const userObj = { firstname, lastname, password }
        localStorage.getItem("userArr", JSON.parse(userArr))
    })
    const a = userArr.find((user) => {
     return firstname === user.firstname && lastname === user.lastname && password === user.password
    })
    if (a) {
        window.location.href = "../html/games.html"
    }
    else{
        alert("אתה לא קיים נא להרשם")
           window.location.href = "../html/register.html"
    }

}
