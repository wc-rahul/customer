export async function createShopifyCustomer({ phone, first_name }) {
  const response = await fetch(
    `https://${process.env.SHOP}/admin/api/2024-01/customers.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': process.env.ACCESS_TOKEN,
      },
      body: JSON.stringify({
        customer: {
          phone,

          accepts_marketing: true,

          sms_marketing_consent: {
            state: "subscribed",
            opt_in_level: "single_opt_in"
          },

          tags: "custom-form,sms",
          note: "Created via custom API"
        }
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data.customer;
}