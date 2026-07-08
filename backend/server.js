require('dotenv').config();

const express = require('express');
const app = express();
const cors = require('cors');

const urlRoutes = require('./routes/urlRoutes');
const { redirectToOriginal } = require('./controllers/urlController');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const PORT = process.env.PORT || 5000;

// Support multiple comma-separated origins in CORS_ORIGIN
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser tools (curl, Postman) which send no origin header.
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
  })
);
app.use(express.json());

// Health check - handy for Render/Railway uptime checks
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok' });
});

// REST API
app.use('/api', urlRoutes);

// Public short-link redirect, kept at the root so links look like
// https://your-domain.com/abc1234
app.get('/:shortCode', redirectToOriginal);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`URL shortener API running on port ${PORT}`);
  console.log(`Base URL: ${process.env.BASE_URL || `http://localhost:${PORT}`}`);
});
