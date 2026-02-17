const Post = require('../models/post');

// @desc    Créer un nouveau post
// @route   POST /api/posts
// @access  Private
exports.createPost = async (req, res) => {
  const { content, image } = req.body;

  try {
    const post = await Post.create({
      userId: req.user._id, // Récupéré grâce au middleware
      content,
      image
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Récupérer tous les posts
// @route   GET /api/posts
// @access  Public
exports.getPosts = async (req, res) => {
  try {
    // On trie par date de création décroissante (-1)
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Supprimer un post
// @route   DELETE /api/posts/:id
// @access  Private
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post non trouvé' });
    }

    // Vérifier que l'utilisateur est bien le créateur du post
    if (post.userId !== req.user._id) {
      return res.status(401).json({ message: 'Non autorisé à supprimer ce post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
