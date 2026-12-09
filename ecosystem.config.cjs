// PM2 process file — start with:  pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: "gwm-mardan",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3100 -H 127.0.0.1",
      instances: 1,
      autorestart: true,
      max_memory_restart: "700M",
      env: { NODE_ENV: "production" },
    },
  ],
};
