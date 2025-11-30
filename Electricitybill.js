function calculateBill() {
    let units = parseInt(document.getElementById("num1").value);  // fixed id
    let amount = 0;

    if (units <= 100) {
        amount = units * 5;
    } 
    else if (units <= 200) {
        amount = (100 * 5) + (units - 100) * 7;
    } 
    else {
        amount = (100 * 5) + (100 * 7) + (units - 200) * 10;
    }

    document.getElementById("result").innerHTML =    // fixed id
        "Total Electricity Bill: Rs. " + amount.toFixed(2);
}
