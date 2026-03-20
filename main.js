// USING INNER HTML
function verifyAge() {
    let taon = document.getElementById("$age").value;
    // We add Number() to make sure the computer treats the input as a digit
    if (Number(taon) >= 18) {
        document.getElementById("answer").innerHTML="Status: You're eligible to vote!";
    }
    else {
        document.getElementById("answer").innerHTML="Status: You're still a minor.";
    }
}