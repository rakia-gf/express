const express = require("express");
const serviceRouter = express.Router();

// Ici on affiche la page EJS au lieu d’un texte
serviceRouter.get("/services", (req, res) => {
  // render = chercher un fichier .ejs dans /views
  res.render("services", {
    title: "Services de notre Boutique",
    services: [
      { 
        name: "Conseil en style", 
        description: "Nos experts vous aident à choisir les tenues adaptées à votre style et votre morphologie.", 
        image: "/images/style.png" 
      },
      { 
        name: "Retouches personnalisées", 
        description: "Nous proposons des retouches rapides et précises pour vos vêtements.", 
        image: "/images/tailor.png" 
      },
      { 
        name: "Livraison rapide", 
        description: "Recevez vos articles chez vous dans les meilleurs délais.", 
        image: "/images/delivery.png" 
      },
      { 
        name: "Emballage cadeau", 
        description: "Emballages soignés pour vos cadeaux ou achats spéciaux.", 
        image: "/images/gift.png" 
      },
      { 
        name: "Événements et ateliers", 
        description: "Participez à nos ateliers de mode et événements exclusifs.", 
        image: "/images/event.png" 
      }
    ]
  });
});

module.exports = serviceRouter;
