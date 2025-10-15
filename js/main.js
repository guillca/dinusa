/**
 * CyberSocial Simulator - Main JavaScript File
 * Gère la timeline, les exercices et l'affichage des messages programmés
 */

class CyberSocialSimulator {
    constructor() {
        this.exerciseRunning = false;
        this.startTime = null;
        this.currentTime = 0;
        this.timeSpeed = 10; // Default speed multiplier
        this.scheduledMessages = [];
        this.displayedMessages = [];
        this.exerciseDuration = 30 * 60; // 30 minutes en secondes
        this.messageIdCounter = 0;
        
        this.activeUsers = 0;
        this.totalPosts = 0;
        
        // DOM Elements
        this.elements = {
            toggleExerciseBtn: document.getElementById('toggleExercise'),
            exerciseStatus: document.getElementById('exerciseStatus'),
            statusText: document.querySelector('.status-text'),
            currentTimeDisplay: document.getElementById('currentTime'),
            timeSpeedSelect: document.getElementById('timeSpeed'),
            progressFill: document.getElementById('progressFill'),
            progressText: document.getElementById('progressText'),
            postsContainer: document.getElementById('postsContainer'),
            activeUsersCount: document.getElementById('activeUsers'),
            totalPostsCount: document.getElementById('totalPosts'),
            navBtns: document.querySelectorAll('.nav-btn'),
            views: document.querySelectorAll('.view')
        };
        
        this.initializeEventListeners();
        this.loadScheduledMessages();
        this.updateDisplay();
        
        // Load example messages if none exist
        if (this.scheduledMessages.length === 0) {
            this.loadExampleMessages();
        }
    }
    
    initializeEventListeners() {
        // Navigation
        this.elements.navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });
        
        // Exercise toggle
        this.elements.toggleExerciseBtn.addEventListener('click', () => {
            this.toggleExercise();
        });
        
        // Time speed control
        this.elements.timeSpeedSelect.addEventListener('change', (e) => {
            this.timeSpeed = parseInt(e.target.value);
        });
        
        // Post interactions
        this.elements.postsContainer.addEventListener('click', (e) => {
            this.handlePostInteraction(e);
        });
    }
    
    switchView(viewName) {
        // Update navigation buttons
        this.elements.navBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        });
        
        // Show selected view
        this.elements.views.forEach(view => {
            view.classList.toggle('active', view.id === viewName + 'View');
        });
    }
    
    toggleExercise() {
        if (this.exerciseRunning) {
            this.stopExercise();
        } else {
            this.startExercise();
        }
    }
    
    startExercise() {
        if (this.scheduledMessages.length === 0) {
            alert('Aucun message programmé. Veuillez d\'abord configurer des messages dans l\'administration.');
            return;
        }
        
        this.exerciseRunning = true;
        this.startTime = Date.now();
        this.currentTime = 0;
        this.displayedMessages = [];
        this.totalPosts = 0;
        this.activeUsers = new Set().size;
        
        // Clear timeline
        const noPosts = this.elements.postsContainer.querySelector('.no-posts');
        if (noPosts) {
            noPosts.style.display = 'none';
        }
        
        // Clear existing posts
        const existingPosts = this.elements.postsContainer.querySelectorAll('.post');
        existingPosts.forEach(post => post.remove());
        
        // Update UI
        this.elements.statusText.textContent = 'En cours';
        this.elements.statusText.className = 'status-text running';
        this.elements.toggleExerciseBtn.innerHTML = '<i class="fas fa-stop"></i> Arrêter';
        this.elements.toggleExerciseBtn.className = 'btn-toggle-exercise stop';
        
        // Start time loop
        this.timeLoop = setInterval(() => {
            this.updateExerciseTime();
        }, 100);
        
        console.log('Exercice démarré avec', this.scheduledMessages.length, 'messages programmés');
    }
    
    stopExercise() {
        this.exerciseRunning = false;
        clearInterval(this.timeLoop);
        
        // Update UI
        this.elements.statusText.textContent = 'Arrêté';
        this.elements.statusText.className = 'status-text';
        this.elements.toggleExerciseBtn.innerHTML = '<i class="fas fa-play"></i> Démarrer';
        this.elements.toggleExerciseBtn.className = 'btn-toggle-exercise';
        
        console.log('Exercice arrêté');
    }
    
    updateExerciseTime() {
        if (!this.exerciseRunning) return;
        
        const elapsed = (Date.now() - this.startTime) / 1000; // seconds
        this.currentTime = elapsed * this.timeSpeed;
        
        // Check if exercise should end
        if (this.currentTime >= this.exerciseDuration) {
            this.stopExercise();
            alert('Exercice terminé!');
            return;
        }
        
        // Check for new messages to display
        this.checkForNewMessages();
        
        // Update display
        this.updateDisplay();
    }
    
    checkForNewMessages() {
        this.scheduledMessages.forEach(message => {
            if (!message.displayed && this.currentTime >= message.timeInSeconds) {
                this.displayMessage(message);
                message.displayed = true;
            }
        });
    }
    
    displayMessage(messageData) {
        const postTemplate = document.getElementById('postTemplate');
        const postElement = postTemplate.content.cloneNode(true);
        
        const post = postElement.querySelector('.post');
        post.dataset.type = messageData.type;
        post.dataset.messageId = messageData.id;
        
        // Set user info
        const userName = post.querySelector('.user-name');
        userName.textContent = messageData.author;
        
        // Set post time
        const postTime = post.querySelector('.post-time');
        postTime.textContent = this.formatTime(this.currentTime);
        
        // Set content
        const postText = post.querySelector('.post-text');
        postText.textContent = messageData.content;
        
        // Handle image if present
        if (messageData.image) {
            const postImage = post.querySelector('.post-image');
            const img = postImage.querySelector('img');
            img.src = messageData.image;
            img.alt = 'Image du message';
            postImage.style.display = 'block';
        }
        
        // Handle link if present
        if (messageData.link) {
            const postLink = post.querySelector('.post-link');
            const link = postLink.querySelector('a');
            link.href = messageData.link;
            link.querySelector('span').textContent = messageData.link;
            postLink.style.display = 'block';
        }
        
        // Initialize interaction stats
        this.initializePostStats(post);
        
        // Add to timeline (insert at top)
        const postsContainer = this.elements.postsContainer;
        const firstPost = postsContainer.querySelector('.post');
        if (firstPost) {
            postsContainer.insertBefore(post, firstPost);
        } else {
            postsContainer.appendChild(post);
        }
        
        // Update stats
        this.totalPosts++;
        this.activeUsers = new Set(this.scheduledMessages.map(m => m.author)).size;
        
        // Play sound effect for suspicious/malicious posts
        if (messageData.type === 'suspicious' || messageData.type === 'malicious') {
            this.playNotificationSound();
        }
        
        console.log('Message affiché:', messageData.author, '-', messageData.content.substring(0, 50) + '...');
    }
    
    initializePostStats(post) {
        const likes = Math.floor(Math.random() * 50);
        const comments = Math.floor(Math.random() * 20);
        const shares = Math.floor(Math.random() * 15);
        
        post.querySelector('.likes-count').textContent = likes;
        post.querySelector('.comments-count').textContent = comments;
        post.querySelector('.shares-count').textContent = shares;
    }
    
    handlePostInteraction(event) {
        const button = event.target.closest('.interaction-btn');
        if (!button) return;
        
        const post = button.closest('.post');
        const messageId = post.dataset.messageId;
        
        if (button.classList.contains('like-btn')) {
            this.handleLike(post, button);
        } else if (button.classList.contains('comment-btn')) {
            this.handleComment(post, button);
        } else if (button.classList.contains('share-btn')) {
            this.handleShare(post, button);
        } else if (button.classList.contains('report-btn')) {
            this.handleReport(post, button, messageId);
        }
    }
    
    handleLike(post, button) {
        const likesCount = post.querySelector('.likes-count');
        const currentLikes = parseInt(likesCount.textContent);
        
        if (button.dataset.liked === 'true') {
            likesCount.textContent = currentLikes - 1;
            button.dataset.liked = 'false';
            button.querySelector('i').className = 'far fa-heart';
        } else {
            likesCount.textContent = currentLikes + 1;
            button.dataset.liked = 'true';
            button.querySelector('i').className = 'fas fa-heart';
        }
    }
    
    handleComment(post, button) {
        const commentsCount = post.querySelector('.comments-count');
        const currentComments = parseInt(commentsCount.textContent);
        commentsCount.textContent = currentComments + 1;
        
        // Simple comment simulation
        setTimeout(() => {
            alert('Fonction de commentaire simulée. Dans un vrai exercice, cela ouvrirait une interface de commentaire.');
        }, 100);
    }
    
    handleShare(post, button) {
        const sharesCount = post.querySelector('.shares-count');
        const currentShares = parseInt(sharesCount.textContent);
        sharesCount.textContent = currentShares + 1;
        
        alert('Message partagé! Dans un exercice réel, cela pourrait avoir des conséquences sur la propagation de la désinformation.');
    }
    
    handleReport(post, button, messageId) {
        const messageData = this.scheduledMessages.find(m => m.id == messageId);
        
        if (messageData && (messageData.type === 'suspicious' || messageData.type === 'malicious')) {
            alert('✅ Bien joué! Vous avez correctement identifié un contenu suspect/malveillant.\\n\\nDans un vrai scénario, cette action aurait permis de protéger votre organisation.');
            post.style.border = '2px solid #38a169';
            post.style.background = 'linear-gradient(90deg, #c6f6d5 0%, #ffffff 10%)';
        } else {
            alert('ℹ️ Ce message ne semble pas suspect. Mais c\'est bien de rester vigilant!\\n\\nDans un vrai scénario, les équipes de sécurité examineraient votre signalement.');
        }
        
        button.disabled = true;
        button.style.opacity = '0.5';
    }
    
    playNotificationSound() {
        try {
            // Create a simple beep sound
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            // Silent fail if audio context is not available
            console.log('Audio context not available');
        }
    }
    
    updateDisplay() {
        // Update time display
        this.elements.currentTimeDisplay.textContent = this.formatTime(this.currentTime);
        
        // Update progress
        const progress = (this.currentTime / this.exerciseDuration) * 100;
        this.elements.progressFill.style.width = `${Math.min(progress, 100)}%`;
        this.elements.progressText.textContent = `${Math.round(Math.min(progress, 100))}%`;
        
        // Update stats
        this.elements.activeUsersCount.textContent = this.activeUsers;
        this.elements.totalPostsCount.textContent = this.totalPosts;
    }
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    parseTime(timeString) {
        const [minutes, seconds] = timeString.split(':').map(num => parseInt(num));
        return minutes * 60 + seconds;
    }
    
    addScheduledMessage(messageData) {
        const newMessage = {
            id: ++this.messageIdCounter,
            time: messageData.time,
            timeInSeconds: this.parseTime(messageData.time),
            author: messageData.author,
            content: messageData.content,
            type: messageData.type || 'normal',
            image: messageData.image || null,
            link: messageData.link || null,
            displayed: false
        };
        
        this.scheduledMessages.push(newMessage);
        this.scheduledMessages.sort((a, b) => a.timeInSeconds - b.timeInSeconds);
        this.saveScheduledMessages();
        
        return newMessage;
    }
    
    removeScheduledMessage(messageId) {
        this.scheduledMessages = this.scheduledMessages.filter(m => m.id != messageId);
        this.saveScheduledMessages();
    }
    
    updateScheduledMessage(messageId, updatedData) {
        const messageIndex = this.scheduledMessages.findIndex(m => m.id == messageId);
        if (messageIndex !== -1) {
            this.scheduledMessages[messageIndex] = {
                ...this.scheduledMessages[messageIndex],
                ...updatedData,
                timeInSeconds: this.parseTime(updatedData.time)
            };
            this.scheduledMessages.sort((a, b) => a.timeInSeconds - b.timeInSeconds);
            this.saveScheduledMessages();
        }
    }
    
    saveScheduledMessages() {
        localStorage.setItem('cybersocial_messages', JSON.stringify({
            messages: this.scheduledMessages,
            messageIdCounter: this.messageIdCounter
        }));
    }
    
    loadScheduledMessages() {
        const saved = localStorage.getItem('cybersocial_messages');
        if (saved) {
            const data = JSON.parse(saved);
            this.scheduledMessages = data.messages || [];
            this.messageIdCounter = data.messageIdCounter || 0;
            
            // Reset displayed flags
            this.scheduledMessages.forEach(message => {
                message.displayed = false;
            });
        }
    }
    
    clearAllMessages() {
        this.scheduledMessages = [];
        this.messageIdCounter = 0;
        this.saveScheduledMessages();
    }
    
    loadExampleMessages() {
        const examples = [
            {
                time: '00:30',
                author: '@alice_martin',
                content: 'Bonjour tout le monde! Belle journée pour travailler 😊',
                type: 'normal'
            },
            {
                time: '01:15',
                author: '@bob_security',
                content: '🚨 URGENT: Votre compte sera suspendu dans 24h si vous ne validez pas vos informations sur ce lien: https://secure-bank-verification.com/urgent-validation',
                type: 'suspicious',
                link: 'https://secure-bank-verification.com/urgent-validation'
            },
            {
                time: '02:00',
                author: '@claire_rh',
                content: 'Rappel: Formation cybersécurité obligatoire ce vendredi à 14h en salle de conférence',
                type: 'normal'
            },
            {
                time: '02:45',
                author: '@dave_it',
                content: '⚠️ Alerte Sécurité: Nous avons détecté des tentatives de phishing ciblant notre organisation. Ne cliquez sur aucun lien suspect et signalez tout email douteux.',
                type: 'warning'
            },
            {
                time: '03:30',
                author: '@fake_ceo',
                content: 'URGENT - Nouveau CEO ici. J\'ai besoin que quelqu\'un m\'achète des cartes iTunes pour un client important. C\'est confidentiel. Merci de me MP.',
                type: 'malicious'
            },
            {
                time: '04:00',
                author: '@emma_compta',
                content: 'Les nouveaux budgets sont disponibles sur l\'intranet. N\'hésitez pas si vous avez des questions!',
                type: 'normal'
            },
            {
                time: '05:15',
                author: '@social_winner',
                content: '🎉 Félicitations! Vous avez gagné un iPhone 15 Pro! Cliquez ici pour réclamer votre prix: http://mega-prize-winner.tk/claim-now',
                type: 'suspicious',
                link: 'http://mega-prize-winner.tk/claim-now'
            },
            {
                time: '06:00',
                author: '@frank_marketing',
                content: 'Super retour sur notre dernière campagne! Les chiffres sont excellents 📈',
                type: 'normal'
            }
        ];
        
        examples.forEach(example => {
            this.addScheduledMessage(example);
        });
        
        console.log('Messages d\'exemple chargés:', this.scheduledMessages.length, 'messages');
    }
    
    // Public methods for admin interface
    getScheduledMessages() {
        return [...this.scheduledMessages];
    }
    
    setExerciseDuration(minutes) {
        this.exerciseDuration = minutes * 60;
    }
}

// Initialize the simulator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.simulator = new CyberSocialSimulator();
    console.log('CyberSocial Simulator initialisé');
});