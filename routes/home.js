const express = require("express");
const homeRouter = express.Router();

// Route pour la page d'accueil (Home)
homeRouter.get("/home", (req, res) => {
  let date = new Date(); // correction: Date avec majuscule
  let hours = date.getHours();

  if (hours > 8 && hours < 21) {
    res.render("open", {
      title: "Bienvenue dans notre Store 🛍️",
      produits: [
        { nom: "Robe élégante", prix: "120 TND", image: "https://via.placeholder.com/300x200?text=Robe+élégante" },
    { nom: "Sac à main", prix: "80 TND", image: "https://via.placeholder.com/300x200?text=Sac+à+main" },
    { nom: "Chaussures", prix: "150 TND", image: "https://via.placeholder.com/300x200?text=Chaussures" },
    { nom: "Montre", prix: "200 TND", image: "https://via.placeholder.com/300x200?text=Montre" },
    { nom: "Lunettes de soleil", prix: "60 TND", image: "https://via.placeholder.com/300x200?text=Lunettes+de+soleil" },
    { nom: "Jupe", prix: "90 TND", image: "https://via.placeholder.com/300x200?text=Jupe" },
    { nom: "T-shirt", prix: "50 TND", image: "https://via.placeholder.com/300x200?text=T-shirt" },
    { nom: "Jean", prix: "110 TND", image: "https://via.placeholder.com/300x200?text=Jean" },
    { nom: "Veste", prix: "180 TND", image: "https://via.placeholder.com/300x200?text=Veste" },
    { nom: "Baskets", prix: "130 TND", image: "https://via.placeholder.com/300x200?text=Baskets" },
    { nom: "Écharpe", prix: "40 TND", image: "https://via.placeholder.com/300x200?text=Écharpe" },
    { nom: "Chapeau", prix: "35 TND", image: "https://via.placeholder.com/300x200?text=Chapeau" }
      ]
    });
  } else {
    res.render("close", {
      title: "Store Fermé ❌",
      message: "Désolé, nous sommes fermés pour le moment."
    });
  }
});

module.exports = homeRouter;
