<p align="center">
  <img src="assets/infinity.svg" width="160" height="160" alt="Infinity Guard logo">
  <h1 align="center">∞ Infinity Guard</h1>
  <p align="center">Group protection. Network-wide moderation. One guard.</p>
</p>

Infinity Guard (@InfinityXguardBot) is a Telegram administration and moderation bot for protecting and managing groups. It is based on The Guard Bot by TheDevs Network and retains its plugin-oriented architecture.

## Features

- Manage a network of Telegram groups from one bot instance.
- Promote and demote bot-level administrators.
- Warn, un-warn, ban and unban users across managed groups.
- Detect and moderate Telegram group/channel links and configured blacklisted domains.
- Remove bots added by non-admin members.
- Report messages to moderators.
- Create custom commands.
- Synchronise moderation status across managed groups.
- Configure moderation logs, presence logs and report destinations.
- Extend functionality through plugins.

## Requirements

- Node.js 22.23.4 or newer.
- A Telegram bot token from [@BotFather](https://t.me/BotFather).
- The bot must be an administrator in each managed group with the permissions required for moderation.

## Local setup

1. Clone this repository.
2. Install dependencies: `npm ci`.
3. Copy `example.config.js` to `config.js` if you want file-based configuration.
4. Set the bot token in `config.js` or the `BOT_TOKEN` environment variable.
5. Set the owner ID to `8827369083` in config or `OWNER_ID`.
6. Start the bot: `npm start`.

Environment variables take precedence over the values in `config.js`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `BOT_TOKEN` | Yes | Telegram Bot API token |
| `OWNER_ID` | Yes | Numeric Telegram ID of the bot owner |
| `DATA_DIR` | No | Directory for NeDB database files; defaults to `./data` |

Never commit bot tokens or private configuration files.

## Render deployment

This repository includes a `render.yaml` Blueprint for a **Background Worker**. A Telegram bot using long polling does not need a public HTTP endpoint, so a worker is the appropriate Render service type.

1. Push or merge the deployment branch to the branch you want Render to deploy.
2. In Render, create a new Blueprint and connect this repository.
3. Set the `BOT_TOKEN` secret when prompted.
4. Keep `OWNER_ID=8827369083` and `DATA_DIR=/var/data`.
5. Deploy the Background Worker.

The Blueprint requests a 1 GB persistent disk mounted at `/var/data`. The bot stores its NeDB databases there. Render's persistent disks and Background Workers require a paid service plan; without persistent storage, local database files can be lost when the service is replaced.

Build command: `npm ci`  
Start command: `npm start`

## Commands

Use `/help` and `/commands` in the bot to see the available commands and their permissions. The bot supports master, admin and regular-user command levels.

## Configuration

Moderation behaviour, warning thresholds, link allowlists/blocklists, log chats, deletion timers and plugins are configured in `example.config.js`. Keep the actual bot token private.

## Source and license

Infinity Guard is distributed under the GNU Affero General Public License v3.0 (AGPL-3.0). It is based on [The Guard Bot by TheDevs Network](https://github.com/TheDevs-Network/the-guard-bot). The original license and attribution are retained.

If you run a modified instance, make the corresponding source available as required by AGPL-3.0 and link to this repository from the bot's public profile/bio.
