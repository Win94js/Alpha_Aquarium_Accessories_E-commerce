module.exports = {
  apps: [
    {
      name: "pos-api",
      script: "server.js",

      // Performance
      instances: "max",
      exec_mode: "cluster",

      // Reliability
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",

      // Logs
      error_file: "logs/app/error.log",
      out_file: "logs/app/out.log",
      merge_logs: true,
      time: true,

      // Environment
      env: {
        NODE_ENV: "production",
        PORT: 5000,
        LOG_LEVEL: "info",
        JWT_SECRET: "your_secret_here",
        DB_URI: "your_mongo_uri_here"
      }
    }
  ]
};
