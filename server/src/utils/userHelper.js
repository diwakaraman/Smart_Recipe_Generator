const User = require('../models/User');

const ensureUser = async (externalId) => {
  if (!externalId) {
    throw new Error('userId is required for this action.');
  }

  const user = await User.findOneAndUpdate(
    { externalId },
    {
      $setOnInsert: {
        name: externalId === 'demo-user' ? 'Demo User' : 'Guest',
        dietaryPreferences: [],
      },
    },
    { upsert: true, new: true }
  );

  return user;
};

module.exports = { ensureUser };

