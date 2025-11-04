function CalculateBMI(){
    let weight = document.getElementById("peso").value;
    let height = document.getElementById("altura").value;
    let bmiResult;

    if(weight == null || height == null)
    {
        alert("Insira um valor");

    }else if(weight <= 10 || height < 1)
    {
        alert("Valor inválido");

    }else
    {
        console.log("Calculating...");
        bmiResult = weight / (height * height);
        console.log("Resultado: " + bmiResult);
        if(bmiResult <= 18.5){
            
            document.getElementById("resultado").textContent = "Abaixo do Peso";
        }else if(bmiResult >= 18.6 && bmiResult < 25){
            document.getElementById("resultado").textContent = "Peso Normal";
        }else if(bmiResult >= 25 && bmiResult < 30){
            document.getElementById("resultado").textContent = "Acima do Peso";
        }else if (bmiResult > 30){
            document.getElementById("resultado").textContent = "Obesidade";
        }
    }


}

