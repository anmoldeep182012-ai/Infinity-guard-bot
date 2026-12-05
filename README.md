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

## Oracle Cloud Ubuntu deployment

Infinity Guard is designed to run as a long-polling Telegram bot. It does not need an inbound HTTP port or a web server. On Oracle Cloud Infrastructure (OCI), run it directly on an Ubuntu VM under `systemd`.

### Recommended instance

- Ubuntu 22.04 LTS or 24.04 LTS.
- OCI Ampere A1 (ARM64) or an AMD64 instance. Ubuntu publishes images for both architectures.
- Node.js 22.23.4 or newer.
- Keep the VM's boot/block volume attached; NeDB files are stored on its filesystem.

OCI Ampere A1 is ARM-based. The project uses Node.js dependencies and should be installed on the VM's own architecture rather than copying `node_modules` from another machine.

### 1. Connect and install prerequisites

Connect to the VM over SSH, then run:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl ca-certificates
uname -m
```

The architecture command normally prints `aarch64` on Ampere A1 or `x86_64` on AMD64.

Install Node.js 22 from NodeSource:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node --version
npm --version
```

Confirm Node.js is at least `v22.23.4`.

### 2. Download the bot

```bash
sudo mkdir -p /opt/infinity-guard /var/lib/infinity-guard
sudo chown -R ubuntu:ubuntu /opt/infinity-guard /var/lib/infinity-guard
git clone --branch infinity-branding https://github.com/anmoldeep182012-ai/Infinity-guard-bot.git /opt/infinity-guard
cd /opt/infinity-guard
npm ci --omit=dev
```

Run `npm ci` on the Oracle VM. Do not copy a `node_modules` folder built on Windows or a different CPU architecture.

### 3. Configure secrets

Create the environment file:

```bash
sudo cp /opt/infinity-guard/deploy/infinity-guard.env.example /etc/infinity-guard.env
sudo nano /etc/infinity-guard.env
```

Set `BOT_TOKEN` to the token from @BotFather. Keep `OWNER_ID=8827369083` and `DATA_DIR=/var/lib/infinity-guard`, unless you intentionally use different values.

Protect the file:

```bash
sudo chown root:root /etc/infinity-guard.env
sudo chmod 600 /etc/infinity-guard.env
sudo mkdir -p /var/lib/infinity-guard
sudo chown ubuntu:ubuntu /var/lib/infinity-guard
```

Never commit the real environment file or share the bot token.

### 4. Install the systemd service

```bash
sudo cp /opt/infinity-guard/deploy/infinity-guard.service /etc/systemd/system/infinity-guard.service
sudo systemctl daemon-reload
sudo systemctl enable --now infinity-guard
```

Check status:

```bash
sudo systemctl status infinity-guard
```

View live logs:

```bash
sudo journalctl -u infinity-guard -f
```

Restart after pulling an update:

```bash
cd /opt/infinity-guard
git pull --ff-only origin infinity-branding
npm ci --omit=dev
sudo systemctl restart infinity-guard
```

### 5. Oracle Cloud networking

Telegram long polling uses outbound HTTPS. No inbound application port is required. Keep SSH access restricted to your own IP where possible; do not open arbitrary ports for this bot. Ensure the VM's subnet/security rules and Ubuntu firewall allow outbound internet access.

### Runtime behaviour and data

- `systemd` starts the bot after boot and restarts it if the process exits.
- NeDB databases are stored in `/var/lib/infinity-guard` through `DATA_DIR`.
- Keep that directory on persistent VM storage and back it up regularly.
- Do not run multiple copies of the same bot token at the same time; only one polling process should own the token.
- The VM must remain running and have outbound internet access for the bot to receive Telegram updates.

## Commands

Use `/help` and `/commands` in the bot to see the available commands and their permissions. The bot supports master, admin and regular-user command levels.

## Configuration

Moderation behaviour, warning thresholds, link allowlists/blocklists, log chats, deletion timers and plugins are configured in `example.config.js`. Keep the actual bot token private.

## Source and license

Infinity Guard is distributed under the GNU Affero General Public License v3.0 (AGPL-3.0). It is based on [The Guard Bot by TheDevs Network](https://github.com/TheDevs-Network/the-guard-bot). The original license and attribution are retained.

If you run a modified instance, make the corresponding source available as required by AGPL-3.0 and link to this repository from the bot's public profile/bio.
