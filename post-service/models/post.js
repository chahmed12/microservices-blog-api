const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  userId: {
    type: String, // On stocke l'ID de l'utilisateur qui a créé le post
    required: true
  },
  content: {
    type: String,
    required: [true, 'Le contenu est requis'],
    trim: true,
    maxlength: [500, 'Le message ne peut dépasser 500 caractères']
  },
  image: {
    type: String, // URL de l'image (optionnel)
    default: ''
  },
  likes: [{
    type: String // Liste des IDs des utilisateurs qui ont aimé
  }],
  // On pourrait ajouter les commentaires ici ou via un service dédié.
  // Pour l'instant, restons simples.
}, {
  timestamps: true // createdAt et updatedAt
});

module.exports = mongoose.model('Post', postSchema);
