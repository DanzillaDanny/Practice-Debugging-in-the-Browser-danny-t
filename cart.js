/*You are tasked with debugging a simple JavaScript application for an e-commerce platform.

The application is supposed to:

Calculate the total price of items in a shopping cart
Apply discounts
Generate a receipt
Unfortunately, the application has several bugs that are causing it to malfunction.*/

//1. Identify Errors:
//○ Use the Console tab to locate syntax and runtime errors.
//○ Use the Sources tab to set breakpoints in the calculateTotal,
//applyDiscount, and generateReceipt functions.

//2. Debug and Fix Errors:
//○ Analyze error messages and the call stack to understand the root
//cause.
//○ Use the debugger statement to pause execution in loops and inspect
//variable values.

//3. Validate Fixes:
//○ Test the corrected program with the given cart and a few edge cases:
//i. An empty cart.
//ii. A cart with one item.
//iii. A discountRate of 0 or 1.
//4. Write a Summary:

const cart = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 },
  { name: "Headphones", price: 200 }
];

function calculateTotal(cartItems) {
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) { // <  Ensures the iteration stops because the last valid index is length -1 and there are 3 items.
      total += cartItems[i].price?? 0; // we stop the loop condition before going out of bounds and add a nullish coalescing operator to handle undefined prices.
  }
  return total;
}

function applyDiscount(total, discountRate) {
  // Validate discountRate. I reassigned the variable rate to 0 so if the input is invalid it won't affect the total.
  const t = Number(total) || 0;
  let rate = Number(discountRate);
  if (Number.isNaN(rate)) {
    rate = 0;
  }
  // Clamp between 0 and 1. This allows a discount rate of 0-100%
  rate = Math.max(0, Math.min(1, rate));
  return t - t * rate;
}

function generateReceipt(cartItems, total) {
  let receipt = "Items:\n";
  cartItems.forEach(item => {
      receipt += `${item.name}: $${item.price}\n`;
  });
  receipt += `Total: $${(total || 0).toFixed(2)}`; //this takes the total, makes sure it's a number, and then places a decimal point with two digits.
  return receipt;
}

// Debugging entry point
console.log("Starting shopping cart calculation...");

const DISCOUNT_RATE = 0.2; // 20%
const fmt2 = n => Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt0 = n => Number(n).toLocaleString(undefined, { maximumFractionDigits: 0 });

const subtotal = calculateTotal(cart);
const finalTotal = applyDiscount(subtotal, DISCOUNT_RATE);
const discountAmount = subtotal - finalTotal;

// I set up the receipt to be organized as follows: items first, then Subtotal, Discount, Total
const receiptText =
`Items:
${cart.map(it => `${it.name}: $${fmt0(it.price)}`).join("\n")}
Subtotal: $${fmt2(subtotal)}
Discount: $${fmt2(discountAmount)}
Total: $${fmt2(finalTotal)}`;
//everything is organized in this one element.
document.getElementById("receipt").textContent = receiptText;

