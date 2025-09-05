// Server-side payment processing example using Node.js and Express
// This is a more complete example showing how to implement the backend for payment processing

const express = require('express');
const app = express();
const stripe = require('stripe')('sk_test_your_secret_key_here'); // Replace with your secret key
const bodyParser = require('body-parser');

// Middleware
app.use(express.static('public'));
app.use(bodyParser.json());

// Serve the frontend files
app.use(express.static('.'));

// Create a checkout session
app.post('/create-checkout-session', async (req, res) => {
  const { productId, productName, productPrice, customerEmail } = req.body;
  
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'mwk', // Malawian Kwacha - change to your currency
          product_data: {
            name: productName,
          },
          unit_amount: productPrice, // Amount in smallest currency unit (cents)
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/success.html?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:3000/products.html',
      customer_email: customerEmail,
    });
    
    res.json({ id: session.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Handle the checkout session completion
app.get('/checkout-session', async (req, res) => {
  const { sessionId } = req.query;
  try {
    if (!sessionId) {
      throw new Error('Session ID is required');
    }
    
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Webhook to handle successful payments
app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = 'whsec_your_webhook_secret'; // Replace with your webhook secret
  
  let event;
  
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }
  
  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      // Fulfill the purchase (e.g., update database, send confirmation email)
      fulfillOrder(session);
      break;
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }
  
  // Return a 200 response to acknowledge receipt of the event
  res.json({received: true});
});

// Function to fulfill the order
function fulfillOrder(session) {
  // Implement your order fulfillment logic here
  console.log('Fulfilling order:', session);
  
  // Example actions:
  // 1. Update inventory
  // 2. Send confirmation email
  // 3. Update order status in database
  // 4. Notify shipping department
  
  // For this example, we'll just log the session data
  console.log('Order fulfilled for customer:', session.customer_details);
  console.log('Product purchased:', session.metadata);
}

// Process a payment with a token (alternative to Checkout Sessions)
app.post('/process-payment', async (req, res) => {
  const { token, amount, description, customerInfo } = req.body;
  
  try {
    // Create a charge using the token
    const charge = await stripe.charges.create({
      amount: amount, // Amount in cents
      currency: 'mwk', // Change to your currency
      source: token, // Token from frontend
      description: description,
      metadata: {
        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_address: customerInfo.address
      }
    });
    
    // If the charge was successful, fulfill the order
    if (charge.status === 'succeeded') {
      fulfillOrder({
        customer_details: {
          name: customerInfo.name,
          email: customerInfo.email
        },
        metadata: {
          description: description
        }
      });
      
      res.json({ 
        success: true, 
        message: 'Payment processed successfully',
        chargeId: charge.id
      });
    } else {
      res.status(400).json({ 
        success: false, 
        message: 'Payment was not successful'
      });
    }
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Test the application at http://localhost:${PORT}`);
});