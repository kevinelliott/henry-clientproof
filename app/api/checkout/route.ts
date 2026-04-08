import Stripe from "stripe";

export async function POST(req: Request) {
  const { plan, email } = await req.json();

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return Response.json({
      error: "Stripe not configured",
      message: "Add STRIPE_SECRET_KEY to your environment variables to enable payments.",
      configRequired: true
    }, { status: 503 });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2026-03-25.dahlia" });

  const prices = {
    starter: process.env.STRIPE_PRICE_STARTER,
    pro: process.env.STRIPE_PRICE_PRO,
  };

  const priceId = prices[plan as keyof typeof prices];
  if (!priceId) {
    return Response.json({ error: "Invalid plan" }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: email,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://clientproof.app"}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://clientproof.app"}/pricing`,
  });

  return Response.json({ url: session.url });
}
