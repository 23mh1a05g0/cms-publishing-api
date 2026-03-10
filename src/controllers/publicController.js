const prisma = require("../config/prisma");


exports.getPublishedPosts = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const totalPosts = await prisma.post.count({
      where: {
        status: "published"
      }
    });

    const posts = await prisma.post.findMany({
      where: {
        status: "published"
      },
      skip,
      take: limit,
      orderBy: {
        publishedAt: "desc"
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

    res.json({
      page,
      limit,
      totalPosts,
      totalPages: Math.ceil(totalPosts / limit),
      data: posts
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.searchPosts = async (req, res) => {
  try {

    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        error: "Search query 'q' is required"
      });
    }

    const posts = await prisma.post.findMany({
      where: {
        status: "published",
        OR: [
          {
            title: {
              contains: q,
              mode: "insensitive"
            }
          },
          {
            content: {
              contains: q,
              mode: "insensitive"
            }
          }
        ]
      },
      orderBy: {
        publishedAt: "desc"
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

    res.json({
      query: q,
      count: posts.length,
      results: posts
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};