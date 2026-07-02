document.getElementById("Btn").onclick = function() {
    let numero = document.getElementById("Num").value;
    document.getElementById("Resultado").innerHTML = ""
    for (let i = 1; i <= 10; i++) {
        document.getElementById("Resultado").innerHTML += numero + " x " + i + " = " + (numero * i) + "<br>";
    } 
}