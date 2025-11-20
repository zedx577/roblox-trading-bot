const AgentModel = require('../models/Agent');
const TransactionModel = require('../models/Transaction');
const { v4: uuidv4 } = require('uuid');

class BaseAgent {
  constructor(agentId, name, client) {
    this.agentId = agentId;
    this.name = name;
    this.client = client;
    this.balance = 0;
    this.totalProfit = 0;
    this.totalTransactions = 0;
    this.minPrice = 10;
    this.maxPrice = 1000;
    this.profitMargin = 0.15; // 15%
  }

  /**
   * تحليل الصفقة وحساب الربح
   */
  analyzeTransaction(buyPrice, sellPrice) {
    const profit = sellPrice - buyPrice;
    const profitPercentage = (profit / buyPrice) * 100;
    
    return {
      buyPrice,
      sellPrice,
      profit,
      profitPercentage,
      isProfit: profit > 0,
      isViable: profitPercentage >= (this.profitMargin * 100),
    };
  }

  /**
   * التفاوض على السعر
   */
  negotiatePrice(customerPrice, marketPrice) {
    const minAcceptable = marketPrice * 0.9; // 90% من السعر
    const maxAcceptable = marketPrice * 1.1; // 110% من السعر

    if (customerPrice >= minAcceptable && customerPrice <= maxAcceptable) {
      return {
        accepted: true,
        finalPrice: customerPrice,
        message: `تم قبول السعر: ${customerPrice}`,
      };
    } else if (customerPrice < minAcceptable) {
      const suggestedPrice = marketPrice * 0.95;
      return {
        accepted: false,
        suggestedPrice,
        message: `السعر منخفض جداً. السعر المقترح: ${suggestedPrice}`,
      };
    } else {
      const suggestedPrice = marketPrice * 1.05;
      return {
        accepted: false,
        suggestedPrice,
        message: `السعر مرتفع جداً. السعر المقترح: ${suggestedPrice}`,
      };
    }
  }

  /**
   * اتخاذ قرار الشراء
   */
  decideToBuy(accountPrice, availableFunds) {
    if (accountPrice > availableFunds) {
      return {
        decision: false,
        reason: 'رصيد غير كافي',
      };
    }

    if (accountPrice < this.minPrice || accountPrice > this.maxPrice) {
      return {
        decision: false,
        reason: 'السعر خارج النطاق المسموح',
      };
    }

    return {
      decision: true,
      reason: 'السعر مناسب والرصيد كافي',
    };
  }

  /**
   * اتخاذ قرار البيع
   */
  decideToSell(accountPrice, costPrice) {
    const analysis = this.analyzeTransaction(costPrice, accountPrice);
    
    if (!analysis.isViable) {
      return {
        decision: false,
        reason: `الربح غير كافي (${analysis.profitPercentage.toFixed(2)}%)`,
      };
    }

    return {
      decision: true,
      reason: `ربح جيد (${analysis.profitPercentage.toFixed(2)}%)`,
      profit: analysis.profit,
    };
  }

  /**
   * إنشاء معاملة جديدة
   */
  async createTransaction(type, accountUsername, amount, customerName, customerContact) {
    try {
      const transactionId = `TXN-${this.agentId}-${uuidv4().slice(0, 8)}`;
      
      const transaction = new TransactionModel({
        transactionId,
        agentId: this.agentId,
        type,
        accountUsername,
        amount,
        customerName,
        customerContact,
        status: amount > 500 ? 'pending' : 'approved', // الصفقات الكبيرة تحتاج موافقة
      });

      await transaction.save();
      return transaction;
    } catch (error) {
      console.error('❌ خطأ في إنشاء المعاملة:', error);
      return null;
    }
  }

  /**
   * تحديث رصيد الوكيل
   */
  async updateBalance(amount) {
    this.balance += amount;
    
    try {
      await AgentModel.findOneAndUpdate(
        { agentId: this.agentId },
        { balance: this.balance },
        { new: true }
      );
    } catch (error) {
      console.error('❌ خطأ في تحديث الرصيد:', error);
    }
  }

  /**
   * تحديث الأرباح
   */
  async updateProfit(profit) {
    this.totalProfit += profit;
    
    try {
      await AgentModel.findOneAndUpdate(
        { agentId: this.agentId },
        { totalProfit: this.totalProfit },
        { new: true }
      );
    } catch (error) {
      console.error('❌ خطأ في تحديث الأرباح:', error);
    }
  }

  /**
   * الحصول على معلومات الوكيل
   */
  async getInfo() {
    try {
      const agent = await AgentModel.findOne({ agentId: this.agentId });
      return agent || null;
    } catch (error) {
      console.error('❌ خطأ في الحصول على معلومات الوكيل:', error);
      return null;
    }
  }

  /**
   * رسالة احترافية للعميل
   */
  formatProfessionalMessage(type, details) {
    const messages = {
      greeting: `السلام عليكم ورحمة الله وبركاته 👋\nأنا ${this.name}، وكيل ذكي متخصص في تجارة حسابات Roblox.\nكيف يمكنني مساعدتك اليوم؟`,
      
      buyOffer: `عرض شراء 💰\nحساب: ${details.username}\nالسعر المقترح: ${details.price}\nالرصيد: ${details.robux} روبوكس\nهل تقبل هذا العرض؟`,
      
      sellOffer: `عرض بيع 📈\nحسابك: ${details.username}\nالسعر المقترح: ${details.price}\nالربح المتوقع: ${details.profit}\nهل تريد المتابعة؟`,
      
      negotiation: `تفاوض 🤝\nالسعر الحالي: ${details.currentPrice}\nالسعر المقترح: ${details.suggestedPrice}\nالفرق: ${details.difference}\nما رأيك؟`,
      
      completed: `✅ تم بنجاح!\nنوع: ${details.type}\nالمبلغ: ${details.amount}\nالوقت: ${new Date().toLocaleString('ar-SA')}\nشكراً لتعاملك معنا!`,
      
      failed: `❌ عذراً، حدث خطأ\nالسبب: ${details.reason}\nيرجى المحاولة لاحقاً أو التواصل مع الدعم.`,
    };

    return messages[type] || 'رسالة غير معروفة';
  }
}

module.exports = BaseAgent;
