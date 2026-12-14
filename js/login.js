document.getElementById('btn-login').addEventListener('click', function(event){
    event.preventDefault(); // from ar default behave off kore dai

    const phoneNumber = document.getElementById('phone-number').value;
    const pin = document.getElementById('pin').value;

        if (phoneNumber === "01765653611" && pin === "6116" ) {

            console.log('welcome');

        } else {
            alert("your phone number or pin is incorrect");
        }
})