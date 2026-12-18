document.getElementById('feature-addmoney-btn').addEventListener('click', function () {

    const divAddmoney = document.getElementById('div-addmoney');
    const divCashout = document.getElementById('div-cashout');

    divCashout.classList.add('hidden');
    divAddmoney.classList.remove('hidden');

})

// cashout feature button

document.getElementById('feature-cashout-btn').addEventListener('click', function () {

    const divAddmoney = document.getElementById('div-addmoney');
    const divCashout = document.getElementById('div-cashout');

    divAddmoney.classList.add('hidden');
    divCashout.classList.remove('hidden');

})


