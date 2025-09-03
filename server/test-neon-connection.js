const { Pool } = require('pg');

// Test Neon Database Connection
const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  try {
    console.log('Testing Neon database connection...');
    
    // Test basic connection
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Database connected successfully!');
    console.log('Current time:', result.rows[0].now);
    
    // Test if clients table exists
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'clients'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Clients table exists');
      
      // Count clients
      const countResult = await pool.query('SELECT COUNT(*) FROM clients');
      console.log('📊 Total clients:', countResult.rows[0].count);
      
      // Show sample data
      const sampleData = await pool.query('SELECT * FROM clients LIMIT 3');
      console.log('📋 Sample clients:');
      sampleData.rows.forEach(client => {
        console.log(`  - ${client.name} (${client.email})`);
      });
    } else {
      console.log('⚠️  Clients table does not exist. Run setup-neon-db.sql');
    }
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
