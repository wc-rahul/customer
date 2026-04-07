import { validateInput } from '../lib/validate.js';
import { createShopifyCustomer } from '../lib/shopify.js';

export default async function handler(req, res) {
  // 🔒 Only POST allowed
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { phone, first_name } = req.body;

    // 🔹 Validate input
    const error = validateInput({ phone });
    if (error) {
      return res.status(400).json({ error });
    }

    // 🔹 Create customer
    const customer = await createShopifyCustomer({
      phone,
      first_name
    });

    return res.status(200).json({
      success: true,
      customer
    });

  } catch (error) {
    console.error('ERROR:', error.message);

    return res.status(500).json({
      error: 'Failed to create customer'
    });
  }
}