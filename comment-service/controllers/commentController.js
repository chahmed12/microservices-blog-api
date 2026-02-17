const Comment = require('../models/Comment');

// @desc    Créer un nouveau commentaire
// @route   POST /api/comments
// @access  Public (devrait être Private avec auth middleware)
exports.createComment = async (req, res) => {
    try {
        // On ne récupère QUE le contenu et l'ID du post depuis le corps de la requête
        const { content, postId } = req.body;

        // On vérifie si l'utilisateur est bien authentifié (req.user existe grâce au middleware)
        if (!req.user) {
             return res.status(401).json({ message: "Non autorisé, token manquant ou invalide" });
        }

        const comment = await Comment.create({
            content,
            postId,
            // SÉCURITÉ : On prend l'ID venant du Token décodé par le middleware
            authorId: req.user._id 
        });

        res.status(201).json(comment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Récupérer les commentaires d'un post
// @route   GET /api/comments/post/:postId
// @access  Public
exports.getCommentsByPost = async (req, res) => {
    try {
        const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: -1 });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
