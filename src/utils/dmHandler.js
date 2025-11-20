const { EmbedBuilder } = require('discord.js');
const { initializeAgents } = require('../agents/agents');

let agents = [];

function initializeDMHandler(client) {
  agents = initializeAgents(client);
}

async function handleDM(message) {
  // تجاهل الرسائل من البوتات
  if (message.author.bot) return;

  try {
    // اختيار وكيل عشوائي للرد
    const selectedAgent = agents[Math.floor(Math.random() * agents.length)];

    // معالجة الرسائل المختلفة
    const userMessage = message.content.toLowerCase();

    if (userMessage.includes('مرحبا') || userMessage.includes('السلام')) {
      const greeting = selectedAgent.formatProfessionalMessage('greeting', {});
      return message.reply({
        content: greeting,
        allowedMentions: { repliedUser: false },
      });
    }

    if (userMessage.includes('شراء') || userMessage.includes('buy')) {
      const response = `${selectedAgent.name} هنا! 💰\n\nأنا مهتم بشراء حسابك. يرجى إخبارني بـ:\n1️⃣ اسم المستخدم\n2️⃣ مستوى الحساب\n3️⃣ عدد الروبوكس\n4️⃣ السعر المتوقع`;
      return message.reply({
        content: response,
        allowedMentions: { repliedUser: false },
      });
    }

    if (userMessage.includes('بيع') || userMessage.includes('sell')) {
      const response = `${selectedAgent.name} جاهز! 📈\n\nأنا أبحث عن حسابات للبيع. يرجى إخبارني بـ:\n1️⃣ نوع الحساب\n2️⃣ السعر المطلوب\n3️⃣ الميزات الخاصة\n4️⃣ طريقة التواصل`;
      return message.reply({
        content: response,
        allowedMentions: { repliedUser: false },
      });
    }

    if (userMessage.includes('سعر') || userMessage.includes('price')) {
      const response = `${selectedAgent.name} يخبرك! 💵\n\nأسعارنا تنافسية جداً:\n• حسابات مبتدئة: 10-50\n• حسابات متوسطة: 50-200\n• حسابات متقدمة: 200-1000+\n\nهل تريد عرض محدد؟`;
      return message.reply({
        content: response,
        allowedMentions: { repliedUser: false },
      });
    }

    // رد افتراضي
    const defaultResponse = `${selectedAgent.name} يقول: 👋\n\nشكراً لرسالتك! يمكنك أن تسأل عن:\n✅ شراء حسابات\n✅ بيع حسابات\n✅ الأسعار والعروض\n✅ معلومات عن الحسابات\n\nكيف يمكنني مساعدتك؟`;
    return message.reply({
      content: defaultResponse,
      allowedMentions: { repliedUser: false },
    });
  } catch (error) {
    console.error('❌ خطأ في معالجة الرسالة المباشرة:', error);
    return message.reply({
      content: '❌ عذراً، حدث خطأ. يرجى المحاولة لاحقاً.',
      allowedMentions: { repliedUser: false },
    });
  }
}

module.exports = {
  initializeDMHandler,
  handleDM,
};
