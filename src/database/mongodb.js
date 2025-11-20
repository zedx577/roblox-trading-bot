const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ تم الاتصال بـ MongoDB بنجاح');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ خطأ في الاتصال بـ MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
