const amount = document.querySelector("#amount");
const guests = document.querySelector("#guests");
const quality = document.querySelector("#quality");
const tipAmount = document.querySelector("#tip-amount");

function calculate() {
  const bill = Number(amount.value);
  const people = Number(guests.value);
  const rate = Number(quality.value);

  if (!amount.value || !quality.value || !Number.isFinite(bill) || bill < 0 ||
      !Number.isInteger(people) || people < 1 || !Number.isFinite(rate) || rate < 0) {
    tipAmount.textContent = "Enter a valid amount, tip rate and guest count.";
  } else {
    tipAmount.textContent = "Tip $" + ((bill * rate) / people).toFixed(2) + " each";
  }
  showTipAmount();
}

function showTipAmount() {
  // Get the snackbar DIV
  var x = document.querySelector("#tip-amount");
  // Add the "show" class to DIV
  x.className = "show";
  // After 3 seconds, remove the show class from DIV
  setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}
