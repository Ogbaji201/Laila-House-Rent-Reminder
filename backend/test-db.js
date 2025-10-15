const db = require('./src/config/database');

async function testConnection() {
  try {
    console.log('🧪 Testing database connection...');
    
    // Test basic connection
    const result = await db.raw('SELECT version()');
    console.log('✅ Database version:', result.rows[0].version);
    
    // Test properties table (might not exist yet, that's ok)
    try {
      const properties = await db('properties').select('*');
      console.log(`✅ Properties table: ${properties.length} records`);
    } catch (error) {
      console.log('ℹ️  Properties table not created yet (this is normal)');
    }
    
    // Test apartment_units table (might not exist yet, that's ok)
    try {
      const units = await db('apartment_units').select('*');
      console.log(`✅ Apartment units table: ${units.length} records`);
    } catch (error) {
      console.log('ℹ️  Apartment units table not created yet (this is normal)');
    }
    
    console.log('🎉 Database connection test passed!');
  } catch (error) {
    console.error('❌ Database connection test failed:', error.message);
    console.log('💡 Make sure PostgreSQL is running and credentials are correct');
  } finally {
    await db.destroy();
  }
}

testConnection();
