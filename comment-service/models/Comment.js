const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: [true, 'Le contenu du commentaire est requis']
    },
    postId: {
        type: String,
        required: [true, "L'ID du post est requis"]
    },
    authorId: {
        type: String, // ID de l'utilisateur qui a commenté
        required: [true, "L'ID de l'auteur est requis"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Comment', commentSchema);
