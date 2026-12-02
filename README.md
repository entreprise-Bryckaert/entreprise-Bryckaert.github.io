# Site entreprise d'Anthony Bryckaert

Site vitrine de la micro-entreprise (freelance IT : cybersécurité, IA, développement, systèmes et réseaux).
Une seule page en HTML / CSS / JavaScript « à la main », sans outil de compilation, sur le même modèle que le site CV ([abryckaert.github.io](https://abryckaert.github.io)).

## Lancer en local

```bash
python3 -m http.server 8001
```

Puis ouvrir http://localhost:8001 (il faut passer par un serveur, pas un double-clic sur `index.html`).

## Organisation

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Contenu : Accueil, Services, Méthode, Pourquoi moi, Réalisations, Informations de l'entreprise, Contact |
| `assets/css/style.css` | Styles repris **tels quels** du site CV (ne pas modifier, pour pouvoir le remplacer par la version du CV) |
| `assets/css/company.css` | Styles propres au site entreprise (cartes services, étapes, bandeau contact, informations de l'entreprise, pied de page), avec leur version thème sombre |
| `assets/js/i18n.js` | Traductions en / fr / es. Clés `biz.*` : propres à ce site ; `company.*` : ancienne section Entreprise ; autres : reprises du CV |
| `assets/js/main.js` | Comportements du CV (menu, portfolio, carrousel, thème…). Seule différence : pas d'écran de chargement au démarrage |
| `assets/vendor/` | Bibliothèques externes. Ne pas modifier |
| `assets/img/` | Logo, photos, captures des projets, logos des expériences |

## Règles (identiques au CV)

- Un texte visible se modifie dans `assets/js/i18n.js`, dans les trois langues. Le texte dans le HTML n'est qu'un secours.
- Après une modification de `style.css`, `company.css`, `i18n.js` ou `main.js`, augmenter son `?v=` dans `index.html`.
- Thème clair / sombre : même mécanisme que le CV (`data-theme` sur `<html>`, bouton soleil / lune).
