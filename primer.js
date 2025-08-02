function calcularMoneda(){
    let moneda,nuevaMoneda;
    moneda=Number(document.getElementById('moneda').value);
    nuevaMoneda=moneda*0.13;
    document.getElementById("nuevaMoneda").textContent=nuevaMoneda;
}
