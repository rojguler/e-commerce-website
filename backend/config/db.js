const { Sequelize } = require('sequelize');
require('dotenv').config();

// MySQL bağlantısı
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false, // SQL sorgularını console'da göstermez
    define: {
      timestamps: true, // createdAt, updatedAt otomatik
      freezeTableName: true // Tablo isimlerini çoğul yapmaz
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Bağlantıyı test et
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL bağlantısı başarılı!');
  } catch (error) {
    console.error('❌ MySQL bağlantı hatası:', error.message);
  }
};

module.exports = { sequelize, testConnection };

