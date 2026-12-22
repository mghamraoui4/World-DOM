# Shopping Cart – DOM Workshop

Panier d'achat interactif en JavaScript vanilla, construit sur le HTML/CSS fourni (Bootstrap 5 + Font Awesome).

## Fonctionnalités

1. **Quantité** : boutons `+` et `-` pour chaque article (minimum 0).
2. **Suppression** : l'icône corbeille retire l'article du panier.
3. **Like** : l'icône cœur bascule entre noir et rouge au clic.
4. **Total** : le prix total se recalcule à chaque changement de quantité ou suppression.

## Structure

```
.
├── index.html
├── script.js
├── style/
│   └── style.css
└── assets/
    ├── baskets.png
    ├── socks.png
    └── bag.png
```

## Installation

Ajouter dans `index.html`, juste avant `</body>`, après le script Bootstrap :

```html
<script src="/script.js"></script>
```

Puis ouvrir `index.html` dans le navigateur (idéalement via un serveur local, car les chemins sont absolus : `/style/style.css`, `/assets/...`).

## Fonctionnement

- `updateTotal()` parcourt chaque `.card`, lit le prix (`.unit-price`) et la quantité (`.quantity`), puis affiche la somme dans `.total`.
- Un écouteur `click` est attaché à chaque icône (`.fa-plus-circle`, `.fa-minus-circle`, `.fa-trash-alt`, `.fa-heart`) de chaque produit.
- Le like utilise `classList.toggle("liked")` et applique la couleur en JS, le CSS fourni n'ayant pas de style dédié.

## Notes

- Les quantités initiales du HTML sont à `0`. Pour des articles préselectionnés, mettre `1` dans les `<span class="quantity">`.
- Alternative CSS pour le like : ajouter `.fa-heart.liked { color: red; }` dans `style.css` et retirer la ligne `heart.style.color` du script.
