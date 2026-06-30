function sumar(){

    /* datos */
    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;
    let result = document.getElementById('result');
    
    /*proceso y resultado */

result.value = parseFloat(num1) + parseFloat(num2);

}

function restar(){

    /* datos */
    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;
    let result = document.getElementById('result');
    
    /*proceso y resultado */

result.value = parseFloat(num1) - parseFloat(num2);

}

function multiplicar(){

    /* datos */
    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;
    let result = document.getElementById('result');
    
    /*proceso y resultado */

result.value = parseFloat(num1) * parseFloat(num2);

}