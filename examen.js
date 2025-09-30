document.writeln("Repite tu nombre 25 veces")
document.writeln("<br>")
for(let i=1;i<26;i++){
    document.writeln(i + " Diego")
    document.writeln("<br>")
}
document.writeln("<br>")
document.writeln("Repite tu apellido 10 veces separado con espacios")
document.writeln("<br>")
for(let i=1;i<11;i++){
    document.writeln(i + " Vizcarra Zapata")
}
document.writeln("<br>")
document.writeln("<br>")
document.writeln("Muestra los primeros 20 numeros pares separados por un guion")
document.writeln("<br>")
for(let i=2;i<41;i+=2){
    document.writeln(i + "-")
}
document.writeln("<br>")
document.writeln("<br>")
document.writeln("Muestra los multiplos de 5 hasta el 50 separados por una coma")
document.writeln("<br>")
for(let i=5;i<51;i+=5){
    document.writeln(i + ",")
}
document.writeln("<br>")
document.writeln("<br>")
document.writeln("Haz una lista con un límite inferior y un límite superior que se haya pedido ingresar al usuario usando prompt.")
document.writeln("<br>")

limiteinf=prompt("Ingrese su limite inferior")
limitesup=prompt("Ingrese su limite superior")

for(let i=limiteinf; i<limitesup; i++){
    document.writeln( i + ",")
}
document.writeln("<br>")
document.writeln("<br>")
document.writeln("Elabora una lista de X numeros (donde X es un numero ingresado por el usuario usando prompt) de un multiplo Y (donde Y tambien es un numero selecionado por el usuario usando prompt")
document.writeln("<br>")

x=prompt("Elige numero X")
y=prompt("Elige mumero Y")

for(let i=x;i<y;i++){
    document.writeln(i + ",")
}