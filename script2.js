let select = document.getElementById("Num");
for (let i = 1; i <= 10; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    select.appendChild(option);

   
}

document.getElementById("Btn").onclick = function() {
    let numero = document.getElementById("Num").value;
    document.getElementById("Resultado").innerHTML = ""
    for (let i = 1; i <= 10; i++) {
        document.getElementById("Resultado").innerHTML += numero + " x " + i + " = " + (numero * i) + "<br>";
    } 
}