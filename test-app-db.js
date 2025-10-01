const { connectToDatabase } = require('./database/mongoose.ts');
require('dotenv').config();

async function testAppConnection() {
    try {
        console.log('🔄 Testing your app\'s database connection...');
        
        await connectToDatabase();
        
        console.log('✅ Your app\'s database connection is working!');
        
    } catch (error) {
        console.error('❌ Connection failed:');
        console.error(error.message);
    }
}

testAppConnection();
