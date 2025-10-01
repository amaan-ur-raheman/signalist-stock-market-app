const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

async function testConnection() {
    try {
        console.log('🔄 Testing database connection...');
        console.log(`📍 Connecting to: ${MONGODB_URI?.substring(0, 50)}...`);
        
        await mongoose.connect(MONGODB_URI);
        
        console.log('✅ Database connection successful!');
        console.log(`📊 Connection state: ${mongoose.connection.readyState}`);
        console.log(`🏷️  Database name: ${mongoose.connection.name}`);
        
        await mongoose.disconnect();
        console.log('🔌 Disconnected from database');
        
    } catch (error) {
        console.error('❌ Database connection failed:');
        console.error(error.message);
        process.exit(1);
    }
}

testConnection();
