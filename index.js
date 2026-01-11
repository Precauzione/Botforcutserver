require("dotenv").config()
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js")

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})

client.once("clientReady", () => {
  console.log("Bot Embed acceso ✅")
})

client.on("messageCreate", (message) => {
  if (message.author.bot) return

  if (message.content.startsWith("!img")) {
    const url = message.content.slice(4).trim()

    if (!url) {
      return message.reply("❌ Usa: !img link-immagine")
    }

    const embed = new EmbedBuilder()
      const args = message.content.split(" ").slice(1)

if (args.length < 1) {
  return message.reply("❌ Usa: !img link-immagine testo")
}

const imageUrl = args.shift() // Prima parola è il link dell'immagine
const text = args.join(" ") || " "  // Il resto è il testo

      .setImage(url)
      .setColor(0x5865f2)

    message.channel.send({ embeds: [embed] })
  }
})

client.login(process.env.TOKEN)
