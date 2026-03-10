const { Queue } = require("bullmq");
const connection = require("../config/redis");

const publishQueue = new Queue("publish-post", {
  connection
});

module.exports = publishQueue;