const crypto = require('crypto');

/**
 * Generates a unique, human-readable order number
 * Example: TCE-20261008-482910 (orders created before Nov 2026 use the old HERB- prefix)
 */
const generateOrderNumber = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  return `TCE-${dateStr}-${randomSuffix}`;
};

module.exports = {
  generateOrderNumber,
};
