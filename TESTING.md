# TechStyle Hub Payment Gateway Testing Guide

This guide explains how to test the payment gateway implementation for the TechStyle Hub website.

## Testing Overview

The payment gateway implementation can be tested in two ways:
1. Frontend-only testing (demo mode)
2. Full integration testing (with backend server)

## Frontend-Only Testing (Demo Mode)

### 1. Test the "Buy Now" Buttons

1. Open `index.html` or `products.html` in your browser
2. Click any "Buy Now" button
3. Verify that you are redirected to `checkout.html`
4. Check that product information is correctly passed in the URL

### 2. Test the Checkout Form

1. On `checkout.html`, fill in the form fields:
   - Full Name
   - Email Address
   - Shipping Address
   - City
   - ZIP Code
2. Click "Complete Purchase"
3. Verify that you see an alert message
4. Confirm that you are redirected to `success.html`

### 3. Test the Success Page

1. On `success.html`, verify that:
   - Order summary is displayed correctly
   - Product information matches what you selected
   - Next steps information is shown
   - "Continue Shopping" and "Contact Support" buttons work

## Full Integration Testing (With Backend)

### Prerequisites

1. Install Node.js (version 12 or higher)
2. Install the required packages:
   ```bash
   npm install express stripe body-parser
   ```

### 1. Set Up the Server

1. Update `server-example.js` with your actual Stripe keys:
   - Replace `sk_test_your_secret_key_here` with your secret key
   - Replace `whsec_your_webhook_secret` with your webhook secret (if using webhooks)

2. Start the server:
   ```bash
   node server-example.js
   ```

3. The server will start on port 3000

### 2. Test the Payment Flow

1. Open your browser and navigate to `http://localhost:3000`
2. Browse products and click "Buy Now"
3. Complete the checkout form
4. Use Stripe's test card:
   - Card Number: 4242 4242 4242 4242
   - Expiration: Any future date
   - CVC: Any 3 digits
5. Submit the payment
6. Verify that the order is processed successfully

### 3. Test Different Scenarios

1. **Successful Payment**
   - Use the test card above
   - Verify successful redirect to success page

2. **Declined Payment**
   - Use card number: 4000 0000 0000 0002
   - Verify error handling

3. **Incorrect CVC**
   - Use card number: 4000 0000 0000 0010
   - Verify error handling

4. **Expired Card**
   - Use card number: 4000 0000 0000 0069
   - Enter a past expiration date
   - Verify error handling

## Testing on Different Devices

### Desktop Browsers

Test on the latest versions of:
- Chrome
- Firefox
- Safari
- Edge

### Mobile Devices

1. Test on iOS (Safari)
2. Test on Android (Chrome)
3. Verify responsive design works correctly
4. Check that forms are easy to use on touch devices

## Common Issues and Solutions

### 1. "Invalid API Key" Error

**Problem**: Stripe returns an invalid API key error
**Solution**: 
- Verify that you're using the correct publishable key in `checkout.html`
- Ensure you're using test keys during development

### 2. Card Element Not Displaying

**Problem**: The card input field doesn't appear on the checkout page
**Solution**:
- Check browser console for JavaScript errors
- Verify that Stripe.js is loaded correctly
- Ensure the `#card-element` div exists in the HTML

### 3. Payment Not Processing

**Problem**: Form submission doesn't result in payment processing
**Solution**:
- Check that all required form fields are filled
- Verify that the server is running (for full integration)
- Check server logs for error messages

### 4. Redirect Issues

**Problem**: After payment, user is not redirected correctly
**Solution**:
- Verify success and cancel URLs in the Stripe session creation
- Check that the success page exists and is accessible

## Automated Testing

For continuous integration, you can set up automated tests using tools like:

1. **Puppeteer** for browser automation
2. **Jest** for unit testing JavaScript functions
3. **Cypress** for end-to-end testing

Example Puppeteer test:
```javascript
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Navigate to the products page
  await page.goto('http://localhost:3000/products.html');
  
  // Click the first "Buy Now" button
  await page.click('.product-card:first-child .buy-btn');
  
  // Wait for redirect to checkout
  await page.waitForSelector('#payment-form');
  
  // Fill in form data
  await page.type('#name', 'Test Customer');
  await page.type('#email', 'test@example.com');
  await page.type('#address', '123 Test Street');
  
  // Submit form
  await page.click('#submit-button');
  
  // Wait for success page
  await page.waitForSelector('.success-icon');
  
  // Verify success
  const successMessage = await page.$eval('.success-content h2', el => el.textContent);
  console.log('Success message:', successMessage);
  
  await browser.close();
})();
```

## Performance Testing

1. Test page load times
2. Verify that Stripe.js loads efficiently
3. Check form submission response times
4. Test with slow network connections

## Security Testing

1. Verify that secret keys are never exposed in client-side code
2. Test for XSS vulnerabilities in form inputs
3. Ensure HTTPS is used in production
4. Validate all server-side inputs

## Conclusion

This testing guide covers the essential steps to verify that the payment gateway implementation is working correctly. Regular testing ensures a smooth customer experience and helps identify issues before they affect real customers.