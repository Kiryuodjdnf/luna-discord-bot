const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const content = message.content.toLowerCase();

  if (content.includes('meow') || content.includes('meowl')) {
    // Show typing indicator
    await message.channel.sendTyping();

    // Wait exactly 1 second
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Send reply
    message.reply('meow');
  }
});

client.login(process.env.TOKEN);