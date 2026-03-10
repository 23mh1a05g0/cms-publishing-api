const { Worker } = require("bullmq");
const prisma = require("../config/prisma");
const connection = require("../config/redis");

console.log("🚀 Publish Worker Started...");

const worker = new Worker(
  "publish-post",
  async (job) => {

    console.log("📩 Job received:", job.data);

    const { postId } = job.data;

    console.log("⏳ Publishing post:", postId);

    await prisma.post.update({
      where: { id: postId },
      data: {
        status: "published",
        publishedAt: new Date()
      }
    });

    console.log("✅ Post published:", postId);
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log("🎉 Job completed:", job.id);
});

worker.on("failed", (job, err) => {
  console.log("❌ Job failed:", err);
});