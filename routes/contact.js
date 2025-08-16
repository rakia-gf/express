const express = require("express");
const contactRouter = express.Router();

// Route pour la page contact
contactRouter.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Page Contact",
    email: "support@mon-site.com",
    phone: "+216 20 000 000"
  });
});

module.exports = contactRouter;
