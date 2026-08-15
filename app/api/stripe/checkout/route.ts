import Stripe from "stripe";

// TODO: replace with live Stripe keys
const stripeSecret = process.env.STRIPE_SECRET_KEY ?? "sk_test_replace_me";

export async function POST(req: Request) {
  try {
    const { amountCents, label } = (await req.json()) as {
      amountCents: number;
      label?: string;
    };

    if (!amountCents || amountCents < 100) {
      return Response.json(
        { error: "Amount must be at least 100 cents." },
        { status: 400 }
      );
    }

    // Skip live call if we're still on the placeholder key.
    if (stripeSecret.includes("replace_me")) {
      // Demo mode: return a stub URL so the flow is testable end-to-end.
      const demoUrl = `https://example.com/stripe-checkout-demo?amount=${amountCents}&label=${encodeURIComponent(
        label ?? "Donation"
      )}`;
      return Response.json({ url: demoUrl, demo: true });
    }

    const stripe = new Stripe(stripeSecret, { apiVersion: "2024-06-20" });

    const origin = req.headers.get("origin") ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: label ? `Summit Donation — ${label}` : "Summit Donation",
            },
            unit_amount: amountCents,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/?donation=success`,
      cancel_url: `${origin}/?donation=cancelled`,
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    return Response.json({ error: "Unable to create checkout session." }, { status: 500 });
  }
}