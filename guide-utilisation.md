# 📋 Guide d'Utilisation - CyberSocial Simulator

## 🚀 Démarrage Rapide

### 1. Premier Lancement
1. Ouvrez `index.html` dans votre navigateur web
2. L'application charge automatiquement 8 messages d'exemple
3. Vous êtes sur l'onglet **Timeline** par défaut
4. Cliquez sur **"Démarrer"** pour lancer votre premier exercice

### 2. Interface Principale

#### 🏠 Timeline (Vue principale)
- **Contrôles de temps** : Affichez le temps écoulé et ajustez la vitesse
- **Barre de progression** : Suivez l'avancement de l'exercice
- **Messages sociaux** : Interface similaire à Twitter/X avec interactions
- **Statistiques** : Nombre d'utilisateurs actifs et de messages

#### ⚙️ Administration
- **Configuration d'exercice** : Définissez titre, durée, description
- **Programmation de messages** : Créez des messages avec timing précis
- **Liste des messages** : Gérez, éditez, supprimez vos messages programmés

#### 📁 Scénarios
- **Scénarios prédéfinis** : 3 scénarios complets prêts à l'emploi
- **Chargement rapide** : Un clic pour charger un scénario complet
- **Niveaux de difficulté** : Débutant, Intermédiaire, Avancé

## 📝 Création d'un Exercice Personnalisé

### Étape 1 : Configuration
1. Allez dans l'onglet **Administration**
2. Remplissez le formulaire **"Configuration de l'Exercice"** :
   - **Titre** : Nom de votre exercice
   - **Durée** : Entre 1 et 180 minutes
   - **Description** : Objectifs pédagogiques
3. Cliquez sur **"Sauvegarder Configuration"**

### Étape 2 : Messages Programmés
1. Dans la section **"Programmer des Messages"** :
   - **Temps** : Format MM:SS (ex: 01:30 pour 1min30s)
   - **Auteur** : Nom d'utilisateur (ajout automatique du @)
   - **Type de message** :
     - 🟢 **Normal** : Message bénin
     - 🟡 **Suspect** : Potentiel phishing
     - 🔴 **Malveillant** : Attaque confirmée
     - 🔵 **Alerte** : Message de sécurité
   - **Contenu** : Texte du message (émojis supportés)
   - **Image** : URL d'image (optionnel)
   - **Lien** : URL suspect (optionnel)

2. Cliquez sur **"Ajouter Message"**
3. Le message apparaît dans la liste en bas
4. Répétez pour créer votre scénario complet

### Étape 3 : Gestion des Messages
- **✏️ Modifier** : Cliquez sur l'icône crayon pour éditer
- **🗑️ Supprimer** : Cliquez sur l'icône poubelle pour effacer
- **Tri automatique** : Les messages sont classés par ordre chronologique

## 🎮 Lancement et Animation

### Démarrer un Exercice
1. Retournez sur l'onglet **Timeline**
2. Vérifiez les paramètres :
   - **Vitesse** : 1x (temps réel) à 60x (accéléré)
   - **Messages programmés** : Compteur visible
3. Cliquez sur **"Démarrer"**
4. Les messages apparaîtront selon leur timing

### Contrôles Pendant l'Exercice
- **Ajuster la vitesse** : Menu déroulant en temps réel
- **Suivre la progression** : Barre de progression et pourcentage
- **Statistiques live** : Utilisateurs actifs et nombre de messages
- **Arrêter** : Bouton "Arrêter" pour stopper l'exercice

### Interactions Pédagogiques
Les participants peuvent interagir avec chaque message :

#### ❤️ J'aime / 💬 Commenter / 🔄 Partager
- **Simulation réaliste** du comportement social
- **Compteurs** qui s'incrémentent
- **Alertes** pour certaines actions (partage de désinformation)

#### 🚩 Signaler (Fonction principale)
- **Messages suspects/malveillants** : Feedback positif ✅
- **Messages normaux** : Encouragement à la vigilance ℹ️
- **Coloration** du message après signalement
- **Désactivation** du bouton pour éviter les doublons

## 📊 Utilisation des Scénarios Prédéfinis

### 🎣 Phishing Basique (15 min) - Débutant
**Objectifs** : Première approche du phishing
- Identifier les URLs suspectes
- Reconnaître l'urgence artificielle
- Distinguer vrais/faux emails officiels

**Déroulement** :
- Messages normaux d'entreprise
- Tentatives de phishing bancaire
- Fausses promotions avec liens
- Messages d'alerte sécurité légitimes

### 🎭 Ingénierie Sociale (20 min) - Intermédiaire
**Objectifs** : Manipulation psychologique
- Usurpation d'identité de dirigeants
- Demandes inhabituelles urgentes
- Techniques de pression sociale

**Déroulement** :
- Faux PDG demandant des cartes cadeaux
- Support technique frauduleux
- Demandes d'informations confidentielles
- Alertes de sécurité légitimes

### 🔒 Attaque Ransomware (25 min) - Avancé
**Objectifs** : Gestion de crise complète
- Comprendre la chaîne d'infection
- Observer la propagation
- Réactions des utilisateurs
- Procédures de crise

**Déroulement** :
- Situation normale
- Email avec pièce jointe malveillante
- Premiers signes d'infection
- Propagation et panique
- Gestion de crise organisationnelle
- Retour d'expérience

## 💡 Conseils d'Animation

### Pour les Formateurs

#### Avant l'Exercice
1. **Préparez le contexte** : Expliquez les objectifs
2. **Testez l'exercice** : Lancez-le une fois en privé
3. **Ajustez la vitesse** : Selon votre public et vos objectifs

#### Pendant l'Exercice
1. **Observez les réactions** : Qui clique, qui signale ?
2. **Encouragez l'interaction** : "Que feriez-vous avec ce message ?"
3. **Pausez si nécessaire** : Arrêtez pour expliquer un point

#### Après l'Exercice
1. **Débrief immédiat** : "Qu'avez-vous remarqué ?"
2. **Analysez les signalements** : Bons réflexes vs erreurs
3. **Tirez les leçons** : Applicabilité au contexte professionnel

### Adaptation au Public

#### **Débutants/Grand Public**
- **Vitesse lente** (1x-5x) pour bien observer
- **Scénarios simples** (Phishing Basique)
- **Explications détaillées** entre les messages

#### **Professionnels IT**
- **Vitesse normale** (10x-30x) pour l'efficacité
- **Scénarios avancés** (Ransomware, Ingénierie Sociale)
- **Focus sur les procédures** et les bonnes pratiques

#### **Dirigeants/Management**
- **Scénarios métier** (Business Email Compromise)
- **Accent sur l'impact** organisationnel et financier
- **Procédures de validation** et de contrôle

## 🔧 Personnalisation Avancée

### Créer des Messages Réalistes

#### **Contenu Authentique**
- Utilisez le **vocabulaire de votre organisation**
- **Noms d'employés** fictifs mais crédibles
- **Références à des projets** ou événements internes

#### **Timing Pédagogique**
- **Échelonnement progressif** : Normal → Suspect → Malveillant
- **Moments clés** : Pauses, réflexion, discussion
- **Crescendo** : Montée en tension pour l'engagement

#### **Types de Messages Équilibrés**
- **70% normaux** : Crédibilité et réalisme
- **20% suspects** : Apprentissage de la vigilance  
- **10% malveillants** : Cas d'école clairement identifiables

### Adaptation Sectorielle

#### **Secteur Financier**
- Messages de **conformité réglementaire**
- Tentatives de **fraude aux virements**
- Usurpation d'**autorités de régulation**

#### **Secteur Santé**
- **Confidentialité patient** et RGPD
- Fausses **urgences médicales**
- Usurpation d'**organismes de santé**

#### **Secteur Public**
- **Procédures administratives** complexes
- Usurpation d'**administrations**
- **Urgences** de service public

## 📱 Utilisation Mobile

### Interface Responsive
- **Adaptation automatique** aux écrans mobiles
- **Navigation simplifiée** : onglets empilés
- **Interactions tactiles** : boutons dimensionnés

### Recommandations
- **Orientation paysage** recommandée sur tablette
- **Zoom navigateur** si nécessaire pour le confort
- **Connexion stable** pour les ressources externes

## 🛠️ Résolution de Problèmes

### Problèmes Courants

#### Les Messages n'Apparaissent Pas
- Vérifiez qu'au moins un message est programmé
- Cliquez sur "Démarrer" l'exercice
- Contrôlez le format de temps (MM:SS)

#### L'Audio ne Fonctionne Pas
- Vérifiez les paramètres de votre navigateur
- Autorisez l'audio sur le site
- Certains navigateurs bloquent l'audio automatique

#### Les Scénarios ne se Chargent Pas
- Actualisez la page
- Vérifiez la console développeur (F12)
- Essayez un autre navigateur

### Support Navigateurs
- **Chrome/Chromium** : Recommandé
- **Firefox** : Compatible
- **Safari** : Compatible (audio limité)
- **Edge** : Compatible
- **Internet Explorer** : Non supporté

## 🎯 Objectifs Pédagogiques par Scénario

### Compétences Développées

#### **Reconnaissance de Menaces**
- Identifier les **signaux d'alerte** visuels
- Analyser la **cohérence** des messages
- Évaluer la **crédibilité** des expéditeurs

#### **Réflexes de Sécurité**
- **Pause avant clic** sur les liens
- **Vérification** des demandes inhabituelles
- **Signalement** systématique des doutes

#### **Gestion de Crise**
- **Réaction appropriée** face aux incidents
- **Communication** en situation de stress
- **Procédures** à suivre et escalade

### Évaluation des Acquis
- **Taux de signalement** des messages suspects
- **Réactivité** face aux alertes
- **Compréhension** des enjeux organisationnels

---

**Bon exercice de formation en cybersécurité ! 🛡️**

*Pour toute question, consultez le README.md principal du projet.*