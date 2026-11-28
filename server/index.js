import 'dotenv/config';
import { createApp } from './app.js';

const port = process.env.PORT === undefined ? 3001 : Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

const app = createApp();
app.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio server running at http://localhost:${port}`);
});
