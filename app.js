function login(){
    let user=document.getElementById("loginUser").value;
    let pass=document.getElementById("loginPass").value;

    if(user==="admin" && pass==="admin123"){
        window.location="dashboard.html";
    }
    else if(user==="operador" && pass==="op1234"){
        window.location="dashboard.html";
        alert("Modo OPERADOR limitado");
    }
    else alert("Credenciales incorrectas");
}
