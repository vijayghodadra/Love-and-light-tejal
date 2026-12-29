import Stripe from 'stripe';
import { config } from 'dotenv';

config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_xxx', {
  apiVersion: '2023-10-16',
});

export interface CreateCheckoutSessionParams {
  userId: string;
  email: string;
  items: {
    name: string;
    description?: string;
    price: string;
    quantity: number;
    images?: string[];
    metadata?: Record<string, string>;
  }[];
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export const createCheckoutSession = async ({
  userId,
  email,
  items,
  successUrl,
  cancelUrl,
  metadata,
}: CreateCheckoutSessionParams) => {
  try {
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'gbp',
        product_data: {
          name: item.name,
          description: item.description,
          images: item.images,
        },
        unit_amount: Math.round(parseFloat(item.price) * 100), // Convert to pence
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        userId,
        ...metadata,
      },
    });

    return session;
  } catch (error) {
    console.error('Stripe checkout error:', error);
    throw error;
  }
};

export const createStripeCustomer = async (email: string, name?: string) => {
  try {
    const customer = await stripe.customers.create({
      email,
      name: name || undefined,
    });
    return customer;
  } catch (error) {
    console.error('Stripe customer creation error:', error);
    throw error;
  }
};

export const retrieveSession = async (sessionId: string) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session;
  } catch (error) {
    console.error('Stripe session retrieval error:', error);
    throw error;
  }
};

export const constructWebhookEvent = (payload: string | Buffer, signature: string) => {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_xxx';
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
};

export const createPrice = async (productName: string, amount: number, currency = 'gbp') => {
  try {
    // First create or get product
    const products = await stripe.products.list({ limit: 1 });
    let product = products.data.find((p) => p.name === productName);

    if (!product) {
      product = await stripe.products.create({ name: productName });
    }

    // Create price
    const price = await stripe.prices.create({
      unit_amount: Math.round(amount * 100),
      currency,
      product: product.id,
    });

    return price;
  } catch (error) {
    console.error('Stripe price creation error:', error);
    throw error;
  }
};

export default stripe;
