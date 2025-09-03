// Environment Configuration
const config = {
  // Server Configuration
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Database Configuration - Neon PostgreSQL
  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_S7Ve6hinJuaj@ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  
  // Database Connection Settings
  DB_HOST: process.env.DB_HOST || 'ep-cool-rain-a1ik7jxc-pooler.ap-southeast-1.aws.neon.tech',
  DB_PORT: process.env.DB_PORT || 5432,
  DB_NAME: process.env.DB_NAME || 'neondb',
  DB_USER: process.env.DB_USER || 'neondb_owner',
  DB_PASSWORD: process.env.DB_PASSWORD || 'npg_S7Ve6hinJuaj',
  
  // CORS Settings
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // SSL Settings
  SSL_MODE: process.env.SSL_MODE || 'require',
  SSL_REJECT_UNAUTHORIZED: process.env.SSL_REJECT_UNAUTHORIZED === 'true' || false
};

module.exports = config;
