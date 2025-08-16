const express = require("express");
const serviceRouter = express.Router();

// Ici on affiche la page EJS au lieu d’un texte
serviceRouter.get("/services", (req, res) => {
  // render = chercher un fichier .ejs dans /views
  res.render("services", { title: "Nos Services", services: ["Web", "Mobile", "Cloud"] });
});

module.exports = serviceRouter;
