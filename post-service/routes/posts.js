const express = require('express');
const router = express.Router();
const {
    createPost,
    getPosts,
    deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');

router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').delete(protect, deletePost);

module.exports = router;
