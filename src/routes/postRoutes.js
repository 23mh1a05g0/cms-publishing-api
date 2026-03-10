const express = require("express");

const router = express.Router();

const postController = require("../controllers/postController");

const { authenticate } = require("../middleware/authMiddleware");

const { authorOnly } = require("../middleware/roleMiddleware");


// CREATE POST
router.post(
  "/",
  authenticate,
  authorOnly,
  postController.createPost
);


// GET ALL POSTS
router.get(
  "/",
  postController.getAllPosts
);


// GET SINGLE POST
router.get(
  "/:id",
  postController.getPostById
);


// UPDATE POST
router.put(
  "/:id",
  authenticate,
  authorOnly,
  postController.updatePost
);


// DELETE POST
router.delete(
  "/:id",
  authenticate,
  authorOnly,
  postController.deletePost
);


// GET REVISION HISTORY
router.get(
  "/:id/revisions",
  postController.getPostRevisions
);


// RESTORE REVISION
router.post(
  "/restore/:revisionId",
  authenticate,
  authorOnly,
  postController.restoreRevision
);

router.post(
  "/schedule/:id",
  authenticate,
  authorOnly,
  postController.schedulePost
);


module.exports = router;