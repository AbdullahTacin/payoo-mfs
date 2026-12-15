document.getElementById('add-money').addEventListener('click', function (event) {
    event.preventDefault();

    const inputAmount = document.getElementById('input-amount').value;
    const inputPin = document.getElementById('input-pin').value;
    const blance = document.getElementById('blance').innerText;


    if (inputPin === '6116') {

        
        const totalBalance = parseFloat(inputAmount) + parseFloat(blance);

        document.getElementById('blance').innerText = totalBalance;

    } else {
        alert("cannot add money your pin is incorrect");
    }

})