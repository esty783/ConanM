const save=()=>{
    let userArr=JSON.parse(localStorage.getItem("userArr"))?JSON.parse(localStorage.getItem("userArr")):[]
    const firstname=document.querySelector("#firstname").value
    const lastname=document.querySelector("#l_name").value
    const password=document.querySelector("#password").value
    const password2=document.querySelector("#password2").value
    console.log(password2.value);
    const form=document.querySelector("form")
    form.addEventListener("submit",(event)=>{
        
    event.preventDefault()
   //* console.log(password2);
    if(password !=password2){
        alert("mistake!!!")
             window.location.href = "../html/register.html"
    }
    else{
        window.location.href="../html/games.html"
    }
    const userObj={firstname,lastname,password,password2}
    userArr.push(userObj)
    localStorage.setItem("userArr",JSON.stringify(userArr))
    })
    
}
