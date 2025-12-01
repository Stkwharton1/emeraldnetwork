const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');

// 1️⃣ Replace these with your own values
const DISCORD_TOKEN = 'MTQyOTQ3MDgzMjExMDg2NjQ0Mg.GSZ-82.1bRJ5_MqAkvhGcGs67SPiCzNV64XSlUP3GUhCk';       // Discord bot token
const CHANNEL_ID = '1426726651269746718';      // WebhookLogger channel ID

const client = new Client({ 
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.on('ready', () => {
    console.log(`Bot logged in as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    // Only process messages from your WebhookLogger channel
    if(message.channel.id !== CHANNEL_ID) return;
    if(!message.content.includes('has joined the server')) return;

    // Extract player name
    const match = message.content.match(/Player (\w+) has joined/);
    if(!match) return;
    const playerName = match[1];

    // Read current players.json
    const file = './players.json';
    let players = [];
    if(fs.existsSync(file)) {
        players = JSON.parse(fs.readFileSync(file));
    }

    // Add player if not exists
    if(!players.find(p => p.name === playerName)) {
        players.push({
            name: playerName,
            rank: "Member",
            last_seen: new Date().toISOString()
        });
        fs.writeFileSync(file, JSON.stringify(players, null, 2));
        console.log(`Added player: ${playerName}`);
    }
});

client.login(DISCORD_TOKEN);
