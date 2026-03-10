const Redis = require("ioredis");

const connection = new Redis({
  host: "cms_redis",
  port: 6379,
  maxRetriesPerRequest: null
});

module.exports = connection;