'use strict';

const form = document.getElementById('checkout-form');
const cardName = document.getElementById('card-name');
const cardNumber = document.getElementById('card-number');
const reviewButton = document.getElementById('review-order');
const statusMessage = document.getElementById('checkout-status');
const demoCardNumber = '4242424242424242';

form.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  statusMessage.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!cardName.value.trim()) {
    cardName.setCustomValidity('Enter a fictional name.');
    cardName.reportValidity();
    return;
  }

  const digits = cardNumber.value.replaceAll(' ', '');
  if (digits !== demoCardNumber) {
    cardNumber.setCustomValidity('Use the sample number shown below the field.');
    cardNumber.reportValidity();
    return;
  }

  form.reset();
  statusMessage.textContent = 'Demo order reviewed. No payment was processed.';
});

reviewButton.disabled = false;
