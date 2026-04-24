const mysql = require('mysql2/promise');
const { Sequelize } = require('sequelize');
require('dotenv').config();

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'smartgear'
};

async function createDatabase() {
  let connection;
  
  try {
    console.log('🔧 Setting up database...\n');
    
    // Connect to MySQL without specifying database
    connection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password
    });
    
    console.log('✅ Connected to MySQL server');
    
    // Create database if it doesn't exist
    await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
    console.log(`✅ Database '${dbConfig.database}' created/verified`);
    
    // Close the connection
    await connection.end();
    
    // Now connect with Sequelize to sync tables
    console.log('\n📊 Setting up tables...');
    
    const sequelize = new Sequelize(
      dbConfig.database,
      dbConfig.user,
      dbConfig.password,
      {
        host: dbConfig.host,
        dialect: 'mysql',
        logging: false
      }
    );
    
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Sequelize connected to database');
    
    // Import models to register them
    require('./models');
    
    // Sync database (create tables)
    await sequelize.sync({ force: false });
    console.log('✅ Database tables created/synced');
    
    console.log('\n🎉 Database setup complete!');
    console.log('\nNext steps:');
    console.log('1. Run: node seed-products.js (to populate products)');
    console.log('2. Run: npm run dev (to start the server)');
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Database setup error:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Make sure MySQL is running');
    console.error('2. Check your database credentials in .env file');
    console.error('3. Ensure MySQL user has CREATE DATABASE privileges');
    
    if (connection) {
      await connection.end();
    }
    process.exit(1);
  }
}

// Run the setup
createDatabase();
