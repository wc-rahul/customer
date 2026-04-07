export function validateInput({ phone }) {
  if (!phone) {
    return 'Phone is required';
  }

  // Basic E.164 check
  if (!/^\+\d{8,15}$/.test(phone)) {
    return 'Invalid phone format. Use +919xxxxxxxxx';
  }

  return null;
}