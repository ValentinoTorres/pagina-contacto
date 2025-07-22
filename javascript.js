let num1 = 0
let num2 = 0
continue_program = 1
let opcion = 0
do{
    num1 = parseFloat(prompt("Ingrese un primer numero: "))
    num2 = parseFloat(prompt("Ingrese un segundo numero: "))
    opcion = parseFloat(prompt("Selecione la accion a hacer ingrsando el numero correspondiente \n 1=suma \n 2=restar \n 3=dividir \n 4=multiplicar \n 5=salir") )
    if (opcion==1) {
        res= num1+num2
        alert("resultado de la suma= " + res)
    }
    else{
        if(opcion==2){
            res=num1-num2
            alert("resultado de la resta= " + res)
        }
        else{
            if(opcion==3){
            res=num1/num2
            alert("resultado de la divicion es= " + res)
        }
        else{
        if(opcion==4){
            res=num1*num2
            alert("resultado de la multiplicacion es= " + res)
        }
        else{
           if(opcion==5)
            alert("Programa finalizado")

        }
        }
        }
    }
}while(opcion!=5)

