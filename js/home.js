document.getElementById('add-money').addEventListener('click', function (event) {
    event.preventDefault();

    const inputAmount = document.getElementById('input-amount').value;
    const inputPin = document.getElementById('input-pin').value;
    const blance = document.getElementById('blance').innerText;


    if (inputPin === '6116') {

        
        const totalBalance = parseFloat(inputAmount) + parseFloat(blance);

        document.getElementById('blance').innerText = totalBalance;

    } else {
        alert("Failed to add money, Please try again");
    }

});

// cashout----------------------------


document.getElementById('cash-out-btn').addEventListener('click', function (event) {
    event.preventDefault();

    const cOutInputAmount = document.getElementById('cOut-input-amount').value;
    const cOutInputPin = document.getElementById('cOut-input-pin').value;
    const blance = document.getElementById('blance').innerText;


    if (cOutInputPin === '6116') {

        
        const totalBalance = parseFloat(blance) - parseFloat(cOutInputAmount);

        document.getElementById('blance').innerText = totalBalance;

    } else {
        alert("Failed to cashout, Please try again");
    } 

});



