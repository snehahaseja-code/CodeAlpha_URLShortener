const { nanoid } = require('nanoid');
const db = require('../config/db');
const { isValidUrl, isValidAlias } = require('../utils/validators');

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';
const SHORT_CODE_LENGTH = 7;

const selectByCode = db.prepare('SELECT * FROM urls WHERE shortCode = ?');
const selectByOriginal = db.prepare('SELECT * FROM urls WHERE originalUrl = ? LIMIT 1');
const insertUrl = db.prepare(`
  INSERT INTO urls (originalUrl, shortCode, shortUrl)
  VALUES (@originalUrl, @shortCode, @shortUrl)
`);
const selectAll = db.prepare('SELECT * FROM urls ORDER BY createdAt DESC');
const incrementClicks = db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE shortCode = ?');
const deleteById = db.prepare('DELETE FROM urls WHERE id = ?');
const selectById = db.prepare('SELECT * FROM urls WHERE id = ?');

function generateUniqueCode() {
  let code;
  do {
    code = nanoid(SHORT_CODE_LENGTH);
  } while (selectByCode.get(code));
  return code;
}

// POST /api/shorten
function shortenUrl(req, res, next) {
  try {
    const { originalUrl, customAlias } = req.body;

    if (!isValidUrl(originalUrl)) {
      const err = new Error('Please provide a valid http:// or https:// URL.');
      err.status = 400;
      throw err;
    }

    // Reuse an existing short URL for the same original URL, but only
    // when the caller did not ask for a specific custom alias.
    if (!customAlias) {
      const existing = selectByOriginal.get(originalUrl);
      if (existing) {
        return res.status(200).json({ success: true, data: existing, reused: true });
      }
    }

    let shortCode;

    if (customAlias) {
      if (!isValidAlias(customAlias)) {
        const err = new Error(
          'Custom alias must be 3-20 characters and contain only letters, numbers, hyphens, or underscores.'
        );
        err.status = 400;
        throw err;
      }
      if (selectByCode.get(customAlias)) {
        const err = new Error('That custom alias is already taken. Try another one.');
        err.status = 409;
        throw err;
      }
      shortCode = customAlias;
    } else {
      shortCode = generateUniqueCode();
    }

    const shortUrl = `${BASE_URL}/${shortCode}`;

    insertUrl.run({ originalUrl, shortCode, shortUrl });
    const created = selectByCode.get(shortCode);

    res.status(201).json({ success: true, data: created, reused: false });
  } catch (err) {
    next(err);
  }
}

// GET /:shortCode  -> redirect + increment clicks
function redirectToOriginal(req, res, next) {
  try {
    const { shortCode } = req.params;
    const row = selectByCode.get(shortCode);

    if (!row) {
      const err = new Error('Short URL not found.');
      err.status = 404;
      throw err;
    }

    incrementClicks.run(shortCode);
    res.redirect(302, row.originalUrl);
  } catch (err) {
    next(err);
  }
}

// GET /api/urls
function getAllUrls(req, res, next) {
  try {
    const rows = selectAll.all();
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/urls/:id
function deleteUrl(req, res, next) {
  try {
    const { id } = req.params;
    const existing = selectById.get(id);

    if (!existing) {
      const err = new Error('URL record not found.');
      err.status = 404;
      throw err;
    }

    deleteById.run(id);
    res.status(200).json({ success: true, message: 'URL deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { shortenUrl, redirectToOriginal, getAllUrls, deleteUrl };
