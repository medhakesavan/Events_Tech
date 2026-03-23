const stripeKey = process.env.STRIPE_SECRET_KEY;
const isStripeConfigured = stripeKey && !stripeKey.includes('your_stripe_secret_key_here');
const stripe = isStripeConfigured ? require('stripe')(stripeKey) : null;
if (!stripe) {
    console.warn('⚠️ Stripe is NOT properly configured. Payment features will be disabled.');
}
const Ticket = require('../models/Ticket');
const { v4: uuidv4 } = require('uuid');

// @desc    Create Stripe checkout session
// @route   POST /api/payments/create-session
const createCheckoutSession = async (req, res) => {
    try {
        if (!stripe) return res.status(500).json({ success: false, message: 'Stripe is not configured on this server.' });
        const { eventId, ticketId, amount, eventTitle } = req.body;
        
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: eventTitle,
                            description: 'Ticket ID: ' + ticketId,
                        },
                        unit_amount: amount * 100, // Amount in cents
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.FRONTEND_URL}/payment-failed`,
            metadata: {
                eventId,
                ticketId,
                userId: req.user._id.toString()
            }
        });

        // Store session ID in ticket? (optional)
        await Ticket.findOneAndUpdate({ ticketId }, { stripeSessionId: session.id });

        res.json({ success: true, url: session.url });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Stripe Webhook (for production)
// @route   POST /api/payments/webhook
const stripeWebhook = async (req, res) => {
    let event;
    const body = req.body;

    // Handle webhook (simplified for now)
    if (body.type === 'checkout.session.completed') {
        const session = body.data.object;
        const ticketId = session.metadata.ticketId;
        
        await Ticket.findOneAndUpdate({ ticketId }, { paymentStatus: 'completed', status: 'confirmed' });
    }

    res.json({ received: true });
};

module.exports = { createCheckoutSession, stripeWebhook };
