export const contactLimits = { name: 100, email: 254, message: 3000 };

export function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Enter a name, email, and message.' };
  }

  const fields = {};
  for (const [field, max] of Object.entries(contactLimits)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    const label = field[0].toUpperCase() + field.slice(1);
    if (!value) return { error: `${label} is required.`, field };
    if (value.length > max) return { error: `${label} must be ${max} characters or fewer.`, field };
    fields[field] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return { error: 'Enter a valid email address.', field: 'email' };
  }
  return { fields };
}
