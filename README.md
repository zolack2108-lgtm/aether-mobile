# aether-mobile
Appli compagnon du jeu VR Aether, en six onglets (Quêtes : le journal du jeu et le passe de combat) :

- **Aujourd'hui** : ce qui t'attend (demandes d'ami, messages non lus, rendez-vous du royaume, fête, ta vie à Aether) ;
- **Avatar** : ton visage dans le jeu, lu sur une photo ;
- **Amis** : demandes, messages privés, appels ;
- **Général** : la discussion de tous les aventuriers ; touche un nom pour ouvrir sa **fiche** (bannière tirée d'une photo du jeu,
  bio, titre, guilde, thème et fond) et l'ajouter en ami ou lui **envoyer des Lumes** (amis seulement, fonction `envoyer_lumes`,
  plafonds 50 000 par envoi et 100 000 par 24 h ; l'ami reçoit un colis dans son jeu) ;
- **Boutique** (l'ancien Marché) : thèmes de l'appli, fonds pour la photo de profil (vus par les amis) et packs d'émojis du jeu, payés avec les Lumes (table `achats_appli`,
  fonction `acheter_appli` côté Supabase ; le jeu retire les Lumes à la partie suivante).
- **Nouveautés v295** (`appli2.js`, chargé après `boutique.js`) : inviter un ami, « Ma semaine à Aether », offrir un article et Pack de Noël, « Essayer sur moi », paiement par carte
  (Google Pay ou Apple Pay dans la fiche, carte sur la page de Stripe), cagnotte de guilde. Tout vient de la fonction `appli2_etat` ; sans elle, ou si une nouveauté est fermée dans la table `reglages`, rien ne s'affiche.
  Les fonctions Edge sont dans `supabase/functions` (aucune clé dans ce dépôt).
- **Coiffures** redessinées (`coiffeur295.js`, `vroid/cheveux295.webp`, chargé après `boutique.js`) ; **tenue de départ** à teinter dans la couleur du joueur (`tenues/`).
- **`sw.js`** : notifications, et fichiers gardés sur le téléphone. La page vient toujours du réseau. Sa liste (chemin, empreinte) et les `?v=` de la page sont écrits par l'assemblage :
  un fichier changé à la main marche encore, mais n'est plus gardé.
