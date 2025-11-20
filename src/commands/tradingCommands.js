const { EmbedBuilder } = require('discord.js');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const Agent = require('../models/Agent');

module.exports = {
  /**
   * أمر عرض الحسابات المتاحة
   */
  async showAccounts(interaction) {
    try {
      const accounts = await Account.find({ status: 'available' }).limit(10);
      
      if (accounts.length === 0) {
        return interaction.reply({
          content: '❌ لا توجد حسابات متاحة حالياً',
          ephemeral: true,
        });
      }

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('📊 الحسابات المتاحة')
        .setDescription(`عدد الحسابات: ${accounts.length}`)
        .setTimestamp();

      accounts.forEach((account, index) => {
        embed.addFields({
          name: `${index + 1}. ${account.username}`,
          value: `💰 السعر: ${account.sellPrice || account.buyPrice}\n⭐ المستوى: ${account.level}\n🎮 روبوكس: ${account.robux}`,
          inline: false,
        });
      });

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('❌ خطأ في عرض الحسابات:', error);
      return interaction.reply({
        content: '❌ حدث خطأ في جلب الحسابات',
        ephemeral: true,
      });
    }
  },

  /**
   * أمر عرض إحصائيات الوكلاء
   */
  async showAgentStats(interaction) {
    try {
      const agents = await Agent.find();
      
      if (agents.length === 0) {
        return interaction.reply({
          content: '❌ لا توجد وكلاء مسجلين',
          ephemeral: true,
        });
      }

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('🤖 إحصائيات الوكلاء')
        .setDescription(`عدد الوكلاء: ${agents.length}`)
        .setTimestamp();

      agents.forEach((agent) => {
        embed.addFields({
          name: agent.name,
          value: `💰 الرصيد: ${agent.balance}\n📈 الأرباح: ${agent.totalProfit}\n📊 المعاملات: ${agent.totalTransactions}\n✅ نسبة النجاح: ${(agent.successRate * 100).toFixed(2)}%`,
          inline: true,
        });
      });

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('❌ خطأ في عرض إحصائيات الوكلاء:', error);
      return interaction.reply({
        content: '❌ حدث خطأ في جلب الإحصائيات',
        ephemeral: true,
      });
    }
  },

  /**
   * أمر عرض المعاملات الحالية
   */
  async showTransactions(interaction) {
    try {
      const transactions = await Transaction.find({ status: 'pending' }).limit(5);
      
      if (transactions.length === 0) {
        return interaction.reply({
          content: '✅ لا توجد معاملات معلقة',
          ephemeral: true,
        });
      }

      const embed = new EmbedBuilder()
        .setColor('#ffff00')
        .setTitle('⏳ المعاملات المعلقة')
        .setDescription(`عدد المعاملات: ${transactions.length}`)
        .setTimestamp();

      transactions.forEach((txn) => {
        embed.addFields({
          name: `${txn.transactionId}`,
          value: `📝 النوع: ${txn.type === 'buy' ? 'شراء' : 'بيع'}\n💵 المبلغ: ${txn.amount}\n👤 العميل: ${txn.customerName || 'مجهول'}\n⏱️ الحالة: ${txn.status}`,
          inline: false,
        });
      });

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('❌ خطأ في عرض المعاملات:', error);
      return interaction.reply({
        content: '❌ حدث خطأ في جلب المعاملات',
        ephemeral: true,
      });
    }
  },

  /**
   * أمر الموافقة على معاملة
   */
  async approveTransaction(interaction, transactionId) {
    try {
      const transaction = await Transaction.findOneAndUpdate(
        { transactionId },
        { status: 'approved', approvedBy: interaction.user.id },
        { new: true }
      );

      if (!transaction) {
        return interaction.reply({
          content: '❌ المعاملة غير موجودة',
          ephemeral: true,
        });
      }

      const embed = new EmbedBuilder()
        .setColor('#00ff00')
        .setTitle('✅ تمت الموافقة')
        .addFields(
          { name: 'معرف المعاملة', value: transaction.transactionId },
          { name: 'النوع', value: transaction.type === 'buy' ? 'شراء' : 'بيع' },
          { name: 'المبلغ', value: `${transaction.amount}` },
          { name: 'الحالة', value: transaction.status }
        )
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error('❌ خطأ في الموافقة على المعاملة:', error);
      return interaction.reply({
        content: '❌ حدث خطأ في الموافقة',
        ephemeral: true,
      });
    }
  },
};
