// DECLARACIONES
function getDeclarations(){
    let data=localStorage.getItem("declarations");
    return data ? JSON.parse(data) : [];
}

function saveDeclarations(list){
    localStorage.setItem("declarations",JSON.stringify(list));
}

function addDeclaration(){
    let list=getDeclarations();
    let id=list.length+1;
    let newItem={
        id:id,
        cliente:document.getElementById("decCliente").value,
        carga:document.getElementById("decCarga").value,
        estado:document.getElementById("decEstado").value
    };
    list.push(newItem);
    saveDeclarations(list);
    alert("Declaración guardada");
    location.reload();
}
