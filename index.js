const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const express = require('express');
const app = express();

// كود الإنعاش عشان Render يفضل شايف البوت صاحي
app.get('/', (req, res) => {
  res.send('Bot is Alive and Running!');
  console.log('--- Heartbeat Received ---');
});
app.listen(3000, () => console.log('Keep-alive server is ready!'));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

// كود الترحيب بالإيمبيد (Welcome Embed)
client.on('guildMemberAdd', async (member) => {
  // ملاحظة: تأكد أن اسم الروم في سيرفرك هو "welcome" أو غيره في الكود تحت
  const channel = member.guild.channels.cache.find(ch => ch.name === 'welcome'); 
  if (!channel) return;

  const welcomeEmbed = new EmbedBuilder()
    .setColor('#0099ff')
    .setTitle('✨ عضو جديد منورنا!')
    .setDescription(`أهلاً بك يا ${member} في السيرفر!`)
    .setThumbnail(member.user.displayAvatarURL())
    .addFields({ name: 'ترتيبك في السيرفر:', value: `${member.guild.memberCount}` })
    .setFooter({ text: 'نتمنى لك وقتاً ممتعاً!' })
    .setTimestamp();

  channel.send({ embeds: [welcomeEmbed] });
});

client.login(process.env.TOKEN); // التوكن هنضيفه في إعدادات Render مش في الكود
