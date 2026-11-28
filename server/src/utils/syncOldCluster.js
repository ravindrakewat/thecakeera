/**
 * Set (or create) admin accounts in a legacy database.
 *
 * Credentials are never hardcoded. Usage:
 *   OLD_CLUSTER_URI="mongodb+srv://..." node src/utils/syncOldCluster.js <password> <email> [email...]
 *
 * The password must be at least 12 characters and is never printed.
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function run() {
  const uri = process.env.OLD_CLUSTER_URI;
  const [password, ...emails] = process.argv.slice(2);

  if (!uri) throw new Error('Set OLD_CLUSTER_URI in the environment.');
  if (!password || password.length < 12) throw new Error('Pass a password of at least 12 characters as the first argument.');
  if (emails.length === 0) throw new Error('Pass at least one admin email after the password.');

  await mongoose.connect(uri);
  const User = mongoose.model(
    'User',
    new mongoose.Schema(
      {
        firstName: String,
        lastName: String,
        name: String,
        email: { type: String, lowercase: true, unique: true },
        password: String,
        phone: String,
        role: String,
        isActive: Boolean,
        isVerified: Boolean,
      },
      { timestamps: true }
    )
  );

  const hash = await bcrypt.hash(password, 10);
  for (const raw of emails) {
    const email = raw.trim().toLowerCase();
    const res = await User.updateOne(
      { email },
      {
        $set: { password: hash, role: 'admin', isActive: true, isVerified: true },
        $setOnInsert: { firstName: 'Cake Era', lastName: 'Admin', name: 'Cake Era Admin', phone: '0000000000' },
      },
      { upsert: true }
    );
    console.log(`${email}: ${res.upsertedCount ? 'created' : 'updated'} as admin`);
  }
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
