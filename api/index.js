/**
 * Vercel serverless wrapper for Express backend.
 * All /api/* requests are routed here.
 */
const app = require('../server/src/index');

module.exports = (req, res) => app(req, res);
