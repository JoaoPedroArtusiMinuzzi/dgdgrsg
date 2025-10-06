let troca = 0;
    function converter() {
      let celsius = 0;
      let fahrenheit = 0;
      let input = document.getElementById("tempInput").value;

      if(input == ""){
        document.getElementById("tempOutput").value = "";
      } else{
          if (troca == 0) {
        fahrenheit = input * (9/5) + 32;
        document.getElementById("tempOutput").value = fahrenheit.toFixed(1);
      } else {
        celsius = (input - 32) * 5/9;
        document.getElementById("tempOutput").value = celsius.toFixed(1);
      }
      }
    }

    setInterval(converter, 100)

    function inverter(){
      console.log(troca)
      if(troca == 0){
        troca = 1;
        document.getElementById("temperatura").innerText = "Fahrenheit → Celsius";
        document.getElementById("tempInput").value = document.getElementById("tempOutput").value;
      } else{
        troca = 0;
        document.getElementById("temperatura").innerText = "Celsius → Fahrenheit";
        document.getElementById("tempInput").value = document.getElementById("tempOutput").value;
      }
    }
