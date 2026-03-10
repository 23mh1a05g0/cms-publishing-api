const prisma = require("../config/prisma");
const slugify = require("slugify");
const publishQueue = require("../queues/publishQueue");

// CREATE POST
exports.createPost = async (req, res) => {
  try {

    const { title, content } = req.body;

    const slug = slugify(title, { lower: true });

    const post = await prisma.post.create({
      data: {
        title,
        content,
        slug,
        authorId: req.user.userId
      }
    });

    res.status(201).json(post);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL POSTS
exports.getAllPosts = async (req, res) => {

  try {

    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            username: true
          }
        }
      }
    });

    res.json(posts);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET POST BY ID
exports.getPostById = async (req, res) => {

  try {

    const { id } = req.params;

    const post = await prisma.post.findUnique({
      where: {
        id: parseInt(id)
      },
      include: {
        author: {
          select: {
            id: true,
            username: true
          }
        }
      }
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE POST (WITH REVISION SAVE)
exports.updatePost = async (req, res) => {

  try {

    const { id } = req.params;
    const { title, content } = req.body;

    const existingPost = await prisma.post.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    // SAVE OLD VERSION IN REVISION TABLE
    await prisma.postRevision.create({
      data: {
        postId: existingPost.id,
        titleSnapshot: existingPost.title,
        contentSnapshot: existingPost.content,
        revisionAuthorId: req.user.userId
      }
    });

    const slug = slugify(title, { lower: true });

    const updatedPost = await prisma.post.update({
      where: { id: parseInt(id) },
      data: {
        title,
        content,
        slug
      }
    });

    res.json(updatedPost);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE POST
exports.deletePost = async (req, res) => {

  try {

    const { id } = req.params;

    await prisma.post.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Post deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET POST REVISION HISTORY
exports.getPostRevisions = async (req, res) => {

  try {

    const { id } = req.params;

    const revisions = await prisma.postRevision.findMany({
      where: {
        postId: parseInt(id)
      },
      include: {
        revisionAuthor: {
          select: {
            id: true,
            username: true
          }
        }
      },
      orderBy: {
        revisionTimestamp: "desc"
      }
    });

    res.json(revisions);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// RESTORE OLD REVISION
exports.restoreRevision = async (req, res) => {

  try {

    const { revisionId } = req.params;

    const revision = await prisma.postRevision.findUnique({
      where: {
        id: parseInt(revisionId)
      }
    });

    if (!revision) {
      return res.status(404).json({ message: "Revision not found" });
    }

    const updatedPost = await prisma.post.update({
      where: { id: revision.postId },
      data: {
        title: revision.titleSnapshot,
        content: revision.contentSnapshot
      }
    });

    res.json(updatedPost);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.schedulePost = async (req, res) => {

  try {

    const { id } = req.params;
    const { scheduledFor } = req.body;

    const post = await prisma.post.update({
      where: { id: parseInt(id) },
      data: {
        status: "scheduled",
        scheduledFor: new Date(scheduledFor)
      }
    });

    const delay = new Date(scheduledFor).getTime() - Date.now();

    await publishQueue.add(
      "publish-post",
      { postId: post.id },
      { delay }
    );

    res.json({
      message: "Post scheduled successfully",
      scheduledFor
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};