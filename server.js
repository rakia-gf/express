const express = require("express");
const app = express();
const PORT = 5000;

// Importer les routes
const serviceRouter = require("./routes/services");
const contactRouter = require("./routes/contact");
const homeRouter = require("./routes/home");

// Définir EJS comme moteur de template
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Middlewares
app.use(express.json());

// Utiliser les routes
app.use("/", serviceRouter);
app.use("/", contactRouter);
app.use("/", homeRouter);

// Route d’accueil par défaut
app.get("/", (req, res) => {
  res.redirect("/home"); // redirection vers /home
});

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
