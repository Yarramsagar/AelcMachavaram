import 'dotenv/config';
import app from './app.js';
import connectDatabase from './config/db.js';
import seedAdmin from './scripts/seedAdmin.js';

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await seedAdmin();
  app.listen(port, () => {
    console.log(`AELC Machavaram API running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('Unable to start server:', error);
  process.exit(1);
});
