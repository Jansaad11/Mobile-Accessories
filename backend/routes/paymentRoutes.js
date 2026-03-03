import express from "express";
import Stripe from "stripe";

const router = express.Router();

// ✅ Pass secret key directly
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//   apiVersion: "2024-06-20", // add version for stability
// });

// Create Payment Intent
router.post("/create-payment-intent", async (req, res) => {
  const { total } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert dollars to cents
      currency: "usd",
      automatic_payment_methods: { enabled: true }, // ✅ recommended
    });

    res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error("Stripe Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
