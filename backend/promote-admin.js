const { connectToDatabase, getDb } = require('./db');

const email = process.argv[2];

if (!email) {
  console.error('Usage: node backend/promote-admin.js <email>');
  process.exit(1);
}

const run = async () => {
  await connectToDatabase();
  const db = getDb();
  const result = await db.collection('users').updateOne(
    { email: email.toLowerCase() },
    { $set: { role: 'admin' } }
  );

  if (result.matchedCount === 0) {
    console.log(`No user found with email ${email}`);
  } else {
    console.log(`${email} promoted to admin.`);
  }
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
