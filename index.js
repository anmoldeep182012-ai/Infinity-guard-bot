// @ts-check
'use strict';

process.chdir(__dirname);
require('ts-node').register({ transpileOnly: true });

const fs = require('fs');
const path = require('path');
const dataDir = path.resolve(process.env.DATA_DIR || './data');
fs.mkdirSync(dataDir, { recursive: true });

const { logError } = require('./utils/log');
const bot = require('./bot');

bot.use(
  require('./handlers/middlewares'),
  require('./plugins'),
  require('./handlers/commands'),
  require('./handlers/regex'),
  require('./handlers/unmatched'),
);

bot.catch(logError);

// eslint-disable-next-line @typescript-eslint/no-floating-promises
bot.launch();

const shutdown = signal => {
  console.log(`Infinity Guard received ${signal}; stopping gracefully.`);
  bot.stop(signal);
};
process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
