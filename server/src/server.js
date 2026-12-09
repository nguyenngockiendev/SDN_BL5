import 'dotenv/config';
import app from './app/app.js';
import { connectDatabase } from './config/db.config.js';

async function startServer() {
  try {
    await connectDatabase();
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`[Server] http://localhost:${port}`));
  } catch (error) {
    console.error('[Server]', error.message);
    process.exitCode = 1;
  }
}

startServer();
