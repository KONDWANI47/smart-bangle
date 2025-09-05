# TechStyle Hub Payment Gateway Setup Guide

This guide explains how to set up and configure the payment gateway for the TechStyle Hub e-commerce website.

## Overview

The payment gateway implementation uses Stripe to process payments securely. The implementation includes:

1. "Buy Now" buttons on product pages
2. Checkout page for collecting customer information
3. Payment processing using Stripe Elements
4. Success page for order confirmation

## Prerequisites

Before setting up the payment gateway, you'll need:

1. A Stripe account (sign up at [stripe.com](https://stripe.com))
2. Your Stripe publishable and secret API keys
3. A web server to host your site (for production)

## Setup Instructions

### 1. Obtain Your Stripe API Keys

1. Log in to your Stripe Dashboard
2. Navigate to Developers > API keys
3. Copy your publishable key (starts with `pk_`)
4. Copy your secret key (starts with `sk_`) - keep this secure!

### 2. Update the Frontend Code

In `checkout.html`, find the Stripe initialization code and replace the placeholder key:

```javascript
// Replace this line:
var stripe = Stripe('pk_test_your_publishable_key_here');

// With your actual publishable key:
var stripe = Stripe('pk_live_YOUR_ACTUAL_PUBLISHABLE_KEY');
```

### 3. Set Up Backend Processing (Required for Production)

The current implementation is a frontend demo. For real payments, you need a backend server to:

1. Receive the payment token from the frontend
2. Process the payment using the Stripe API
3. Handle webhooks for payment confirmations

See `server-example.js` for a sample Node.js implementation.

### 4. Test the Integration

Stripe provides test card numbers for development:

- Card Number: 4242 4242 4242 4242
- Expiration: Any future date
- CVC: Any 3 digits

## File Structure

```
tech-main/
├── index.html          # Home page with product listings
├── products.html       # Dedicated products page
├── checkout.html       # Payment processing page
├── success.html        # Order confirmation page
├── script.js           # Frontend JavaScript functionality
├── styles.css          # Styling for all pages
├── payment-handler.js  # Sample backend payment functions
├── server-example.js   # Sample server implementation
└── PAYMENT_SETUP.md    # This file
```

## How It Works

### 1. Product Selection

When a customer clicks a "Buy Now" button:
1. The button's data attributes provide product information
2. JavaScript in `script.js` handles the click event
3. The customer is redirected to `checkout.html` with product details

### 2. Checkout Process

On the checkout page:
1. Customer enters shipping information
2. Stripe Elements collects card details securely
3. Card information is tokenized (never sent to your server)
4. Token and form data are sent to your server

### 3. Payment Processing

Your server must:
1. Receive the token and form data
2. Use the Stripe API to process the payment
3. Handle success and error responses
4. Update your database and send confirmation emails

### 4. Confirmation

After successful payment:
1. Customer is redirected to `success.html`
2. Order details are displayed
3. Next steps information is provided

## Security Considerations

1. **Never expose your secret key** in client-side code
2. Always use HTTPS in production
3. Implement proper server-side validation
4. Use Stripe's recommended security practices
5. Set up webhook signing for payment confirmations

## Customization Options

### Changing Product Information

Update the data attributes on "Buy Now" buttons:
```html
<button class="buy-btn" 
        data-product-id="1" 
        data-product-name="Smart Bangle Pro" 
        data-product-price="20000">
    Buy Now
</button>
```

### Modifying Payment Amounts

Prices are stored in the smallest currency unit (cents for USD):
- $20.00 = 2000 cents
- Update the `data-product-price` attribute accordingly

### Styling the Payment Form

All checkout page styles are in `styles.css`:
- Form elements: `.payment-form`, `.form-group`, etc.
- Card element: `#card-element`
- Error messages: `#card-errors`

## Troubleshooting

### Common Issues

1. **"Invalid API Key" Error**
   - Ensure you're using the correct publishable key
   - Check that you're using test keys in development

2. **Card Element Not Displaying**
   - Verify Stripe.js is loaded correctly
   - Check browser console for JavaScript errors

3. **Payment Not Processing**
   - Ensure your backend server is running
   - Check server logs for error messages

### Testing Tips

1. Use Stripe's test card numbers
2. Test different card scenarios (declined, invalid CVC, etc.)
3. Verify webhook handling with Stripe CLI
4. Test on different devices and browsers

## Support

For implementation issues:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com/)
- TechStyle Hub Development Team