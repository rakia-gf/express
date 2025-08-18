const express = require("express");
const homeRouter = express.Router();

// Route pour la page d'accueil (Home)
homeRouter.get("/home", (req, res) => {
  let date = new Date(); // correction: Date avec majuscule
  let hours = date.getHours();

  if (hours > 8 && hours < 18) {
    res.render("open", {
      title: "Bienvenue dans notre Store 🛍️",
      produits: [
        { nom: "Robe élégante", prix: "120 TND", image: "https://cdn.youcan.shop/stores/70b5e49684c684fd205463d1e20339a8/products/mtQA200DTtcgawPsKrrX5DPAW9E6IPB8V5QK8NRc.jpeg" },
    { nom: "Sac à main", prix: "80 TND", image: "https://m.media-amazon.com/images/I/61sgM7kGppL._UF1000,1000_QL80_.jpg" },
    { nom: "Chaussures", prix: "150 TND", image: "https://www.enjolive.fr/wp-content/uploads/2022/07/basket-multicolore-plateforme-ariella-femme.jpeg" },
    { nom: "Montre", prix: "200 TND", image: "https://www.bijourama.com/media/produits/festina/img/montre-femme-festina-02-017mademoiselle-f20596-1-bracelet-acier-dore_3371042_1140x1140.jpg" },
    { nom: "Lunettes de soleil", prix: "60 TND", image: "https://univers-des-lunettes.com/cdn/shop/collections/main_image4Small-Rectangle-Sunglasses-Women-Oval-Vintage-Brand-Designer-Square-Sun-Glasses-For-Women-Shades-Female-Eyewear_1600x.webp?v=1711720126https://images.zen.com.tn/uploads/8_U2_A7975_42101ac10a.jpghttps://images.zen.com.tn/uploads/8_U2_A7975_42101ac10a.jpg" },
    { nom: "Jupe", prix: "90 TND", image: "https://images.zen.com.tn/uploads/8_U2_A7975_42101ac10a.jpg" },
    { nom: "T-shirt", prix: "50 TND", image: "https://ags-live.cdn.aboutyou.cloud/images/63601cc5aa453d74f623647d104e2459.jpg?brightness=1&width=800&height=1067&quality=75&bg=FFFFFF" },
    { nom: "Jean", prix: "110 TND", image: "https://www.coindesfilles.fr/media/catalog/product/cache/1/image/400x500/9df78eab33525d08d6e5fb8d27136e95/p/a/pa00210_2_3.jpg" },
    { nom: "Veste", prix: "180 TND", image: "https://chillandlit.tn/142754-large_default/veste-cuir-longue-avec-doublure.jpg" },
    { nom: "Baskets", prix: "130 TND", image: "https://ultimaboutique.tn/2684-home_default/basket-femme-vivi.jpg" },
    { nom: "Écharpe", prix: "40 TND", image: "https://rosace.com.tn/uploads/articles/1706193036.jpg" },
    { nom: "Chapeau", prix: "35 TND", image: "https://i0.wp.com/www.youreleganceshop.com/wp-content/uploads/2022/07/chapeau-de-plage-tendance-paille-fleur.jpg?fit=900%2C1198&ssl=1" }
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
