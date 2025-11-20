require('dotenv').config();
const { Client, GatewayIntentBits, ChannelType } = require('discord.js');
const connectDB = require('./database/mongodb');
const { initializeDMHandler, handleDM } = require('./utils/dmHandler');
const { initializeAgents } = require('./agents/agents');
const AgentModel = require('./models/Agent');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// متغيرات عامة
let agents = [];

/**
 * حدث تسجيل الدخول
 */
client.on('ready', async () => {
  console.log(`✅ تم تسجيل دخول البوت: ${client.user.tag}`);
  
  // الاتصال بـ MongoDB
  await connectDB();

  // تهيئة الوكلاء
  agents = initializeAgents(client);
  initializeDMHandler(client);
  
  console.log(`🤖 تم تهيئة ${agents.length} وكلاء ذكي`);

  // حفظ الوكلاء في قاعدة البيانات
  await saveAgentsToDatabase();

  // تعيين حالة البوت
  client.user.setActivity('تجارة حسابات Roblox 📊', { type: 'WATCHING' });
});

/**
 * حفظ الوكلاء في قاعدة البيانات
 */
async function saveAgentsToDatabase() {
  try {
    for (const agent of agents) {
      const existingAgent = await AgentModel.findOne({ agentId: agent.agentId });
      
      if (!existingAgent) {
        const newAgent = new AgentModel({
          agentId: agent.agentId,
          name: agent.name,
          balance: 0,
          totalProfit: 0,
          totalTransactions: 0,
          successRate: 0,
          minPrice: agent.minPrice,
          maxPrice: agent.maxPrice,
          profitMargin: agent.profitMargin,
          status: 'active',
        });
        
        await newAgent.save();
        console.log(`✅ تم حفظ الوكيل: ${agent.name}`);
      }
    }
  } catch (error) {
    console.error('❌ خطأ في حفظ الوكلاء:', error);
  }
}

/**
 * معالجة الرسائل المباشرة
 */
client.on('messageCreate', async (message) => {
  // تجاهل الرسائل من البوتات
  if (message.author.bot) return;

  // معالجة الرسائل المباشرة فقط
  if (message.channel.isDMBased()) {
    await handleDM(message);
  }
});

/**
 * معالجة الأوامر في الخوادم
 */
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return; // فقط الرسائل في الخوادم

  if (message.content.startsWith('!')) {
    const args = message.content.slice(1).split(/ +/);
    const command = args.shift().toLowerCase();

    try {
      switch (command) {
        case 'accounts':
          const tradingCommands = require('./commands/tradingCommands');
          await tradingCommands.showAccounts(message);
          break;

        case 'agents':
          const tradingCommands2 = require('./commands/tradingCommands');
          await tradingCommands2.showAgentStats(message);
          break;

        case 'transactions':
          const tradingCommands3 = require('./commands/tradingCommands');
          await tradingCommands3.showTransactions(message);
          break;

        case 'help':
          const helpEmbed = {
            content: `
📚 **قائمة الأوامر:**
\`!accounts\` - عرض الحسابات المتاحة
\`!agents\` - عرض إحصائيات الوكلاء
\`!transactions\` - عرض المعاملات المعلقة
\`!help\` - عرض المساعدة
            `,
          };
          await message.reply(helpEmbed);
          break;

        default:
          await message.reply('❌ أمر غير معروف. اكتب `!help` للمساعدة');
      }
    } catch (error) {
      console.error('❌ خطأ في معالجة الأمر:', error);
      await message.reply('❌ حدث خطأ في معالجة الأمر');
    }
  }
});

/**
 * معالجة الأخطاء
 */
client.on('error', (error) => {
  console.error('❌ خطأ في البوت:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ وعد مرفوض بدون معالجة:', reason);
});

/**
 * تسجيل الدخول
 */
const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('❌ DISCORD_TOKEN غير موجود في متغيرات البيئة');
  process.exit(1);
}

client.login(token);
