 function calculateDiscount() {

    let price = document.getElementById("price").value;
    let discount = document.getElementById("discount").value;

    let result = document.getElementById("result");
    let message = document.getElementById("message");

    if (price === "" || discount === "") {
        message.innerHTML = "Please enter both values!";
        result.innerHTML = "Final Amount: ₹0.00";
        return;
    }

    price = Number(price);
    discount = Number(discount);

    if (isNaN(price) || isNaN(discount) || price < 0 || discount < 0 || discount > 100) {
        message.innerHTML = "Please enter valid numbers!";
        result.innerHTML = "Final Amount: ₹0.00";
        return;
    }

    let discountAmount = (price * discount) / 100;

    let finalAmount = price - discountAmount;

    result.innerHTML = "Final Amount: ₹" + finalAmount.toFixed(2);

    message.innerHTML = "You saved ₹" + discountAmount.toFixed(2);
}
