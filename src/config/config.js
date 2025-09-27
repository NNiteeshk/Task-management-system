const config = {
  // API Configuration
  api: {
    baseURL:  
    timeout: 30000, // 30 seconds
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  },

  // Application Settings
  app: {
    name: 'TaskBoard',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  },

  // Database Configuration (for reference)
  database: {
    type: 'MySQL',
    host: 'localhost',
    port: 3306,
    name: 'taskboard'
  },

  // Email Configuration (for reference)
  email: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false
  },

  // Feature Flags
  features: {
    enableNotifications: true,
    enableDarkMode: true,
    enableEmailNotifications: true
  },

  // Pagination Settings
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 50
  },

  // Cache Settings
  cache: {
    enabled: true,
    duration: 5 * 60 * 1000 // 5 minutes in milliseconds
  }
};

export default config; 