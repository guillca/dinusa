# 🚀 Guide de Déploiement - CyberSocial Simulator

Ce guide vous explique comment déployer le CyberSocial Simulator sur différents environnements.

## 📋 Prérequis

### Fichiers Nécessaires
```
CyberSocial-Simulator/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── admin.js
│   └── scenarios.js
├── README.md
├── guide-utilisation.md
├── exemples-messages.md
└── DEPLOIEMENT.md (ce fichier)
```

### Compatibilité Navigateur
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ❌ Internet Explorer (non supporté)

## 🌐 Déploiement Web

### Option 1 : Serveur Web (Recommandé)

#### Apache
1. Copiez tous les fichiers dans le répertoire web :
   ```bash
   cp -r CyberSocial-Simulator/ /var/www/html/cybersocial/
   ```

2. Configurez le virtual host :
   ```apache
   <VirtualHost *:80>
       ServerName cybersocial.votredomaine.com
       DocumentRoot /var/www/html/cybersocial
       
       <Directory /var/www/html/cybersocial>
           AllowOverride All
           Require all granted
       </Directory>
   </VirtualHost>
   ```

3. Redémarrez Apache :
   ```bash
   sudo systemctl restart apache2
   ```

#### Nginx
1. Copiez les fichiers :
   ```bash
   cp -r CyberSocial-Simulator/ /var/www/cybersocial/
   ```

2. Configuration Nginx :
   ```nginx
   server {
       listen 80;
       server_name cybersocial.votredomaine.com;
       root /var/www/cybersocial;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
       
       # Cache statique pour les performances
       location ~* \\.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1M;
           add_header Cache-Control \"public, immutable\";
       }
   }
   ```

3. Redémarrez Nginx :
   ```bash
   sudo systemctl restart nginx
   ```

### Option 2 : Hébergement Gratuit

#### GitHub Pages
1. Créez un dépôt GitHub public
2. Uploadez tous les fichiers
3. Activez GitHub Pages dans Settings → Pages
4. Sélectionnez la branche `main`
5. Votre site sera disponible sur : `https://votrenom.github.io/cybersocial-simulator`

#### Netlify
1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier complet sur le dashboard
3. Votre site est immédiatement en ligne avec une URL aléatoire
4. Configurez un domaine personnalisé si souhaité

#### Vercel
1. Installez Vercel CLI :
   ```bash
   npm i -g vercel
   ```
2. Dans le dossier du projet :
   ```bash
   vercel
   ```
3. Suivez les instructions de déploiement

### Option 3 : CDN (Content Delivery Network)

#### Configuration Cloudflare
1. Uploadez les fichiers sur votre hébergeur
2. Configurez Cloudflare :
   - Compression automatique activée
   - Minification CSS/JS activée
   - Cache statique optimisé
   - SSL/TLS forcé

## 💻 Déploiement Local

### Serveur de Développement Simple

#### Python (Recommandé pour les tests)
```bash
# Python 3
cd CyberSocial-Simulator
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Accessible sur : http://localhost:8000

#### Node.js (http-server)
```bash
npm install -g http-server
cd CyberSocial-Simulator
http-server -p 8000
```

#### PHP
```bash
cd CyberSocial-Simulator
php -S localhost:8000
```

### Ouverture Directe (Non Recommandé)
⚠️ Certaines fonctionnalités peuvent ne pas marcher :
- Ouvrir `index.html` directement dans le navigateur
- Problèmes potentiels avec LocalStorage
- Restrictions CORS sur les ressources externes

## 📱 Configuration Mobile

### Responsive Design
- Interface automatiquement adaptée
- Pas de configuration supplémentaire requise
- Test sur différentes résolutions recommandé

### PWA (Progressive Web App)
Pour transformer l'application en PWA, ajoutez :

1. **Manifest.json** :
```json
{
  \"name\": \"CyberSocial Simulator\",
  \"short_name\": \"CyberSocial\",
  \"description\": \"Simulateur de formation cybersécurité\",
  \"start_url\": \"/\",
  \"display\": \"standalone\",
  \"theme_color\": \"#2b6cb0\",
  \"background_color\": \"#f5f7fa\",
  \"icons\": [
    {
      \"src\": \"icon-192.png\",
      \"sizes\": \"192x192\",
      \"type\": \"image/png\"
    }
  ]
}
```

2. **Service Worker** (optionnel pour cache offline)

## 🔒 Sécurité et HTTPS

### Certificat SSL Gratuit (Let's Encrypt)
```bash
# Installation Certbot
sudo apt install certbot python3-certbot-apache

# Génération du certificat
sudo certbot --apache -d cybersocial.votredomaine.com
```

### Headers de Sécurité
Ajoutez dans votre configuration serveur :
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 🎯 Optimisations Performance

### Compression Gzip
Configuration Apache :
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/json
</IfModule>
```

### Cache Navigateur
```apache
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css \"access plus 1 month\"
    ExpiresByType application/javascript \"access plus 1 month\"
    ExpiresByType text/html \"access plus 1 hour\"
</IfModule>
```

### Minification (Optionnel)
Pour réduire la taille des fichiers :
1. CSS : Utilisez un outil comme `cssnano`
2. JavaScript : Utilisez `terser` ou `uglify-js`
3. HTML : Utilisez `html-minifier`

## 📊 Monitoring et Analytics

### Google Analytics (Optionnel)
Ajoutez dans `<head>` de index.html :
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src=\"https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID\"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### Logs Serveur
Surveillez les logs pour :
- Erreurs 404 (ressources manquantes)
- Temps de réponse
- Volume d'utilisation

## 🏢 Déploiement Entreprise

### Serveur Intranet
1. **Hébergement interne** : Serveur web dédié
2. **Authentification** : Intégration AD/LDAP (modification requise)
3. **Proxy** : Configuration des proxies d'entreprise
4. **Certificats** : Certificats internes ou auto-signés

### Sécurisation Avancée
- **Restriction d'accès** : VPN ou réseau interne uniquement  
- **Audit logs** : Traçabilité des utilisations
- **Sauvegarde** : Données de configuration et scénarios personnalisés

## 🔧 Personnalisation Post-Déploiement

### Branding Entreprise
1. **Logo** : Remplacez l'icône dans l'en-tête
2. **Couleurs** : Modifiez les variables CSS
3. **Textes** : Adaptez les messages et descriptions

### Configuration par Défaut
Modifiez dans `js/main.js` :
```javascript
// Durée par défaut (en minutes)
this.exerciseDuration = 30 * 60;

// Vitesse par défaut
this.timeSpeed = 10;

// Messages d'exemple (supprimez si non souhaités)
if (this.scheduledMessages.length === 0) {
    // this.loadExampleMessages(); // Commentez cette ligne
}
```

## 📋 Checklist de Déploiement

### Avant le Déploiement
- [ ] Tous les fichiers sont présents
- [ ] Test en local effectué
- [ ] Personnalisation terminée
- [ ] Sauvegarde réalisée

### Déploiement
- [ ] Serveur web configuré
- [ ] HTTPS activé
- [ ] Permissions fichiers correctes
- [ ] DNS configuré (si applicable)

### Post-Déploiement
- [ ] Test complet effectué
- [ ] Performance vérifiée
- [ ] Accessibilité mobile validée
- [ ] Documentation utilisateur disponible

### Maintenance
- [ ] Surveillance logs activée
- [ ] Sauvegardes programmées
- [ ] Mises à jour de sécurité planifiées

## 🆘 Résolution de Problèmes

### Erreurs Courantes

#### Erreur 404 sur les ressources
- Vérifiez les chemins relatifs
- Contrôlez les permissions fichiers
- Validez la structure des dossiers

#### CSS/JS ne se chargent pas
- Vérifiez les URLs des CDN
- Contrôlez la configuration du cache
- Testez sans proxy/bloqueur de publicité

#### LocalStorage ne fonctionne pas
- Vérifiez que le site est servi en HTTP/HTTPS (pas file://)
- Contrôlez les paramètres de confidentialité du navigateur
- Testez en navigation privée

### Support
- Consultez les logs serveur
- Utilisez les outils développeur (F12)
- Testez sur différents navigateurs
- Vérifiez la console JavaScript

---

## 📞 Support Technique

Pour tout problème de déploiement :
1. Consultez d'abord ce guide
2. Vérifiez les prérequis système
3. Testez en local avant le déploiement
4. Consultez la documentation du serveur web utilisé

**Bon déploiement ! 🚀**