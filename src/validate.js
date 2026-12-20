const isText = (value) => typeof value === 'string' && value.trim() !== '';

const rules = {
  name: { required: true, check: isText, message: 'name must be a non-empty string' },
  category: { required: true, check: isText, message: 'category must be a non-empty string' },
  price: {
    required: true,
    check: (value) => Number.isFinite(value) && value >= 0,
    message: 'price must be a number >= 0',
  },
  inStock: {
    required: false,
    check: (value) => typeof value === 'boolean',
    message: 'inStock must be a boolean',
  },
};

// Returns only the known fields, so id, createdAt and unknown fields are ignored.
function validate(body, { partial = false } = {}) {
  const data = {};
  const errors = [];

  for (const [field, rule] of Object.entries(rules)) {
    if (!Object.hasOwn(body, field)) {
      if (rule.required && !partial) errors.push(`${field} is required`);
    } else if (rule.check(body[field])) {
      data[field] = body[field];
    } else {
      errors.push(rule.message);
    }
  }
  return { data, errors };
}

module.exports = { validate };
