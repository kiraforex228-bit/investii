# Application Web/Mobile – Plateforme de Suivi d’Investissement & Trading (Version Démo Professionnelle)

## Concept

Créer une application moderne permettant :

* d’inscrire des clients,
* d’afficher leurs informations,
* de suivre un investissement simulé avec animations,
* d’afficher des graphiques de trading en temps réel,
* de gérer plusieurs niveaux de financement,
* de visualiser une progression jusqu’à 100%,
* tout en restant transparente sur le fait qu’il s’agit d’une plateforme de simulation ou d’investissement légalement conforme.

---

# 1. Écran de Connexion

## Fonctionnalités

* Email / mot de passe
* Connexion administrateur
* Authentification sécurisée
* Logo animé
* Fond sombre moderne avec effets lumineux

## Design

* Style fintech premium
* Couleurs : noir, bleu électrique, vert trading
* Boutons arrondis avec effet glow

## Actions et Réponses

- Bouton "Connexion" : Vérifie les credentials. Si admin (email: admin@demo.com, password: admin123), redirige vers dashboard. Sinon, erreur "Identifiants invalides".
- Animation logo : Rotation lente au chargement.

---

# 2. Tableau de Bord Principal

## Affichage principal

* Total clients inscrits : Nombre dynamique, commence à 0, augmente à chaque inscription.
* Total investissements actifs : Nombre d'investissements lancés.
* Montant global investi : Somme des montants simulés.
* Graphique de performance : Graphique ApexCharts simulé.
* Activité récente : Liste des dernières actions.

## Menu latéral

* Dashboard : Page actuelle.
* Clients : Liste des clients.
* Investissements : Liste des investissements.
* Trading Live : Page de trading.
* Transactions : Historique des transactions.
* Notifications : Liste des notifications.
* Paramètres : Paramètres utilisateur.

## Actions

- Clic sur menu : Navigation vers la page correspondante.
- Stats : Mise à jour en temps réel via state.

---

# 3. Système d’Inscription Client

## Informations à enregistrer

* Nom complet
* Pays
* Indicatif du pays
* Numéro de téléphone
* Photo du client (upload)
* Adresse email
* ID client automatique : Généré comme "CLI" + timestamp.
* Code QR / Code-barres unique : Généré avec qrcode library.

## Fonctionnement

Chaque client reçoit :

* un identifiant unique,
* un QR Code,
* un code-barres généré automatiquement,
* une fiche personnelle.

## Design de la fiche client

* Photo à gauche
* Informations à droite
* Bouton “Valider le numéro”
* QR Code affiché en bas

## Actions

- Bouton "Inscrire" : Ajoute le client à la liste, génère ID et QR, redirige vers profil client.
- Upload photo : Stockée localement (base64).
- Validation numéro : Animation de chargement, puis ouvre page investissement.

---

# 4. Validation du Numéro

## Fonctionnement

Quand l’administrateur clique sur :

### “Valider le numéro”

Alors :

* une animation démarre (spinner),
* une roue de chargement tourne,
* une vérification du numéro s’effectue (simulée),
* une nouvelle page s’ouvre automatiquement (page investissement).

## Actions

- Clic "Valider" : Animation 3s, puis navigation.

---

# 5. Page d’Investissement Live

## Éléments affichés

### À gauche

* Photo du client
* Nom du client
* Pays
* Numéro
* Statut du compte

### Au centre

* Grand graphique de trading en direct : ApexCharts avec données simulées en temps réel.
* Chandeliers de marché : Simulés.
* Chiffres qui bougent en temps réel : Prix BTC, ETH, etc.
* Valeurs vertes et rouges
* Volume du marché
* Prix des actifs

### À droite

* Barre de progression : De 0% à 100%, animée.
* Pourcentage d’évolution
* Profit simulé : Calculé basé sur progression.
* Temps restant : Compte à rebours simulé.

## Actions

- Bouton "Lancer l'Investissement" : Démarre la progression et le graphique.

---

# 6. Bouton “Lancer l’Investissement”

## Fonctionnement

Quand l’utilisateur clique :

### “Lancer l’Investissement”

Alors :

* la barre de progression démarre (interval toutes les 2s, +5%),
* le graphique commence à bouger (données random),
* les chiffres du marché changent en direct (setInterval),
* l’animation de trading devient active.

## Progression

Exemple :

* 5% -> 12% -> 27% -> 48% -> 70% -> 95% -> 100%

À 100%, notification "Investissement terminé", bouton pour bills.

---

# 7. Système des “Bills” / Niveaux

## Boutons disponibles

### 1. Premier Bill – 250$

Bouton :

### “Premier Bill”

Message affiché :

> Pour continuer l’investissement, le client doit effectuer une transaction supplémentaire de 250$ afin d’augmenter le niveau du compte.

Boutons :

* OK : Ferme le modal.
* Continuer : Simule paiement, niveau up, reset progression.

---

### 2. Deuxième Bill – 400$

Bouton :

### “Deuxième Bill”

Message affiché :

> Une nouvelle validation financière de 400$ est demandée pour débloquer le niveau supérieur d’investissement.

Boutons :

* OK
* Continuer

---

### 3. Troisième Bill – 5000$

Bouton :

### “Troisième Bill”

Message affiché :

> Le compte premium nécessite une validation avancée de 5000$ pour accéder aux investissements haute performance.

Boutons :

* OK
* Continuer

## Actions

- Après 100%, bouton bill apparaît.
- Continuer : Ajoute au montant investi, niveau +1, reset.

---

# 8. Graphique Trading Temps Réel

## Fonctionnalités visuelles

* Bougies japonaises animées : Simulées avec ApexCharts.
* Prix qui changent en temps réel : Random updates.
* Graphiques BTC / ETH / Forex
* Indicateurs techniques : Simples.
* Animations fluides
* Zoom du graphique : Via ApexCharts.
* Historique des performances

## Technologies

* ApexCharts

## Actions

- Mise à jour toutes les 1s avec nouvelles données.

---

# 9. Barre de Progression Dynamique

## Fonctionnement

La barre :

* progresse automatiquement,
* change de couleur (vert),
* affiche les profits simulés (progress * 1000 $),
* atteint progressivement 100%.

## Effets

* Animation glow : CSS.
* Effet néon
* Pourcentage animé
* Son optionnel : Pas implémenté.

---

# 10. Notifications Intelligentes

## Exemples

* Investissement lancé
* Niveau débloqué
* Progression atteinte
* Nouvelle transaction détectée
* Marché en hausse
* Marché en baisse

## Types

* Popup animé : Toast avec framer-motion.
* Notification toast
* Alerte sonore : Pas implémenté.

## Actions

- Affichées automatiquement sur événements.

---

# 11. Technologies Utilisées

## Frontend

* React
* Next.js
* Tailwind CSS
* Framer Motion

## Temps réel

* setInterval pour simulation

## Charts

* ApexCharts

## QR

* qrcode

---

# 12. Retrait d'Argent

## Bouton "Retirer"

Situé dans le profil client ou transactions.

## Méthodes de Retrait

Liste de toutes les méthodes connues :

- Virement bancaire (Bank Transfer)
- Portefeuilles crypto (Bitcoin, Ethereum, etc.)
- Mobile Money (Orange Money, MTN Mobile Money, etc.)
- PayPal
- Western Union
- MoneyGram
- Skrill
- Neteller
- Virement SEPA
- Chèque
- Espèces (cash pickup)
- Carte de crédit/débit (recharge)
- Apple Pay / Google Pay
- Venmo
- Cash App
- Zelle
- Revolut
- Wise
- Stripe
- Coinbase
- Binance Pay

## Fonctionnement

- Sélection méthode : Modal avec liste.
- Montant : Input.
- Confirmer : Simule retrait, notification "Retrait en cours", montant déduit du profit simulé.

## Sécurité

- Simulation, pas de vrai paiement.

---

# 13. Données

- Tout commence à 0.
- Mise à jour basée sur actions utilisateur.
- Stockage local (localStorage pour persistance).

---

# 14. Pages

- /login : Connexion
- /dashboard : Principal
- /clients : Liste clients
- /client/[id] : Profil client
- /investment/[id] : Page investissement
- /trading : Trading live
- /transactions : Historique
- /settings : Paramètres
- /notifications : Notifications

---

# 15. Authentification

- Simple state pour admin.
- Pas de vrai auth.

---

# 16. Animations

- Framer Motion pour transitions, spinners, etc.

---

# 17. Responsive

- Mobile friendly avec Tailwind.

---

# 18. Conformité

- Affichage "Simulation" partout.