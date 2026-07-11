// One-time migration: explicitly sets tokenVersion = 0 on any existing
// user documents that predate this field. Not strictly required
// (Mongoose's schema default handles this on the fly), but makes the
// field visible in the database immediately. Safe to run multiple times.
require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');

const run = async () => {
  await connectDB();

  const result = await User.updateMany(
    { tokenVersion: { $exists: false } },
    { $set: { tokenVersion: 0 } }
  );

  console.log(`Migration complete. Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);
  process.exit(0);
};

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});