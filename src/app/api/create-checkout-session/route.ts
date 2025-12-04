import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // @ts-ignore - Using stable API version
  apiVersion: '2024-12-18.acacia',
});

export async function POST(req: Request) {
  try {
    const { priceId, plan } = await req.json();

    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
    }

    // Map price IDs to actual amounts for dynamic pricing
    const priceMapping: { [key: string]: { amount: number; interval: 'month' | 'year'; name: string } } = {
      'price_professional_monthly': { amount: 4900, interval: 'month', name: 'Professional Plan (Monthly)' },
      'price_professional_yearly': { amount: 47000, interval: 'year', name: 'Professional Plan (Yearly)' },
      'price_enterprise_monthly': { amount: 19900, interval: 'month', name: 'Enterprise Plan (Monthly)' },
      'price_enterprise_yearly': { amount: 191000, interval: 'year', name: 'Enterprise Plan (Yearly)' },
    };

    const priceInfo = priceMapping[priceId];
    if (!priceInfo) {
      return NextResponse.json(
        { error: 'Invalid price ID' },
        { status: 400 }
      );
    }

    // Create a product and price on-the-fly for testing
    const product = await stripe.products.create({
      name: priceInfo.name,
      description: `FinScrecyInx - ${priceInfo.name}`,
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: priceInfo.amount,
      currency: 'usd',
      recurring: {
        interval: priceInfo.interval,
      },
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      metadata: {
        priceId,
        plan: plan || 'unknown',
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
