const BaseAgent = require('./BaseAgent');

/**
 * الوكلاء الـ 11 مع مواصفاتهم المختلفة
 */

class Agent1_Trader extends BaseAgent {
  constructor(client) {
    super('AGENT-001', '🏆 المتداول الأول', client);
    this.minPrice = 10;
    this.maxPrice = 500;
    this.profitMargin = 0.20; // 20%
  }
}

class Agent2_Negotiator extends BaseAgent {
  constructor(client) {
    super('AGENT-002', '💬 المفاوض الماهر', client);
    this.minPrice = 20;
    this.maxPrice = 800;
    this.profitMargin = 0.18; // 18%
  }
}

class Agent3_Analyst extends BaseAgent {
  constructor(client) {
    super('AGENT-003', '📊 محلل السوق', client);
    this.minPrice = 15;
    this.maxPrice = 1000;
    this.profitMargin = 0.25; // 25%
  }
}

class Agent4_Scout extends BaseAgent {
  constructor(client) {
    super('AGENT-004', '🔍 الكشاف', client);
    this.minPrice = 5;
    this.maxPrice = 300;
    this.profitMargin = 0.15; // 15%
  }
}

class Agent5_Specialist extends BaseAgent {
  constructor(client) {
    super('AGENT-005', '⭐ المتخصص', client);
    this.minPrice = 50;
    this.maxPrice = 2000;
    this.profitMargin = 0.30; // 30%
  }
}

class Agent6_Optimizer extends BaseAgent {
  constructor(client) {
    super('AGENT-006', '⚡ محسّن الأداء', client);
    this.minPrice = 25;
    this.maxPrice = 600;
    this.profitMargin = 0.22; // 22%
  }
}

class Agent7_Hunter extends BaseAgent {
  constructor(client) {
    super('AGENT-007', '🎯 صياد الفرص', client);
    this.minPrice = 8;
    this.maxPrice = 400;
    this.profitMargin = 0.17; // 17%
  }
}

class Agent8_Master extends BaseAgent {
  constructor(client) {
    super('AGENT-008', '👑 الماستر', client);
    this.minPrice = 100;
    this.maxPrice = 5000;
    this.profitMargin = 0.35; // 35%
  }
}

class Agent9_Swift extends BaseAgent {
  constructor(client) {
    super('AGENT-009', '⚙️ السريع', client);
    this.minPrice = 12;
    this.maxPrice = 450;
    this.profitMargin = 0.19; // 19%
  }
}

class Agent10_Wise extends BaseAgent {
  constructor(client) {
    super('AGENT-010', '🧠 الحكيم', client);
    this.minPrice = 40;
    this.maxPrice = 1500;
    this.profitMargin = 0.28; // 28%
  }
}

class Agent11_Phantom extends BaseAgent {
  constructor(client) {
    super('AGENT-011', '👻 الشبح', client);
    this.minPrice = 30;
    this.maxPrice = 700;
    this.profitMargin = 0.24; // 24%
  }
}

/**
 * إنشاء جميع الوكلاء
 */
function initializeAgents(client) {
  return [
    new Agent1_Trader(client),
    new Agent2_Negotiator(client),
    new Agent3_Analyst(client),
    new Agent4_Scout(client),
    new Agent5_Specialist(client),
    new Agent6_Optimizer(client),
    new Agent7_Hunter(client),
    new Agent8_Master(client),
    new Agent9_Swift(client),
    new Agent10_Wise(client),
    new Agent11_Phantom(client),
  ];
}

module.exports = {
  Agent1_Trader,
  Agent2_Negotiator,
  Agent3_Analyst,
  Agent4_Scout,
  Agent5_Specialist,
  Agent6_Optimizer,
  Agent7_Hunter,
  Agent8_Master,
  Agent9_Swift,
  Agent10_Wise,
  Agent11_Phantom,
  initializeAgents,
};
