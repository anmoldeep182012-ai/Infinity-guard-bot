// @ts-check
'use strict';

const fs = require('fs');
const path = require('path');

/** @type { import('../typings/config').Config } */
const defaults = require('../example.config');
const localConfigPath = path.resolve(__dirname, '../config.js');
const localConfig = fs.existsSync(localConfigPath) ? require(localConfigPath) : {};

const config = {
  ...defaults,
  ...localConfig,
  master: process.env.OWNER_ID || localConfig.master || defaults.master,
  token: process.env.BOT_TOKEN || localConfig.token || defaults.token,
};

if (!config.token) {
  throw new Error('Missing Telegram bot token. Set BOT_TOKEN in the environment or config.js.');
}
if (!config.master) {
  throw new Error('Missing bot owner. Set OWNER_ID in the environment or config.js.');
}

const eq = require('./eq');
const ms = require('millisecond');
const { expireWarnsAfter = Infinity } = config;
const isNewerThan = date => warning => warning.date >= date;
/** @param {Date} date */
const isWarnNotExpired = date =>
  isNewerThan(date.getTime() - ms(expireWarnsAfter));

const stringOrNumber = x => ['string', 'number'].includes(typeof x);
const masters = [].concat(config.master);

if (!masters.every(x => stringOrNumber(x) && /^@?\\w+$/.test(String(x)))) {
  throw new Error('Invalid value for `master` in config file: ' + config.master);
}

const isMaster = user =>
  user && masters.some(x =>
    user.id === Number(x) ||
    user.username && eq.username(user.username, String(x)));

const getNewChatMembers = message =>
  message?.new_chat_members ||
  message?.community_chat_joined && [message.from];

module.exports = {
  config,
  isMaster,
  isWarnNotExpired,
  expireWarnsAfter,
  getNewChatMembers,
};
