document.getElementById("cashout-btn").
addEventListener("click",function(){
    // 1- get the agent number & validate
    const cashoutInput = document.getElementById("cashout-number");
    const cashoutNumber = cashoutInput.value;
    console.log(cashoutNumber);
    if(cashoutNumber.length !=11){
        alert("Invalid Agent Number");
        return;
    }
    // 2- get the amount , validate , convert to number
    const cashoutAmountInput = document.getElementById("cashout-amount");
    const cashoutAmount = cashoutAmountInput.value;
    console.log(cashoutAmount);
    // 3- get the current Balance , validate , convert to Number
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log(balance);
    // 4- Calculate new Balance
    const newBalance = Number(balance) - Number(cashoutAmount);
    if(newBalance < 0){
        alert("Invalid Amount");
        return;
    }
    console.log("Newbalance: ",newBalance);
    // 5- Get the pin and verify

    const cashoutPinInput = document.getElementById("cashout-pin");
    const pin = cashoutPinInput.value;
    // console.log(pin);
    if(pin === "1234"){
        alert("cashout succesfully");
        console.log("Newbalance: ",newBalance);
        balanceElement.innerText = newBalance;
    }else{
        alert("invalid pin");
        return;
    }

    // 5-1 true: show an alert> set Balance
    // 5-2 true: show an error alert > return
})