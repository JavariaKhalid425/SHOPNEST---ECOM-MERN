const Stripe = require('stripe')
require('dotenv').config()

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const createOrder = async (req, res) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(req.body.amount * 100), // Amount ko cents mein convert karta hai
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true
      }
    })

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      id: paymentIntent.id
    })
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message })
  }
}

const verifyPayment = async (req, res) => {
  try {
    const { paymentIntentId } = req.body

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status == 'succeeded') {
      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        paymentIntent
      })
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment not completed yet',
        status: paymentIntent.status
      })
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Payment verification failed',
      error: error.message
    })
  }
};

module.exports={createOrder,verifyPayment}