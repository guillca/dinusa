/**
 * CyberSocial Simulator - Admin Interface
 * Gère la configuration des exercices et la programmation des messages
 */

class AdminInterface {
    constructor() {
        this.simulator = null;
        this.editingMessageId = null;
        
        // DOM Elements
        this.elements = {
            exerciseForm: document.getElementById('exerciseForm'),
            exerciseTitle: document.getElementById('exerciseTitle'),
            exerciseDuration: document.getElementById('exerciseDuration'),
            exerciseDescription: document.getElementById('exerciseDescription'),
            
            messageForm: document.getElementById('messageForm'),
            messageTime: document.getElementById('messageTime'),
            messageAuthor: document.getElementById('messageAuthor'),
            messageType: document.getElementById('messageType'),
            messageContent: document.getElementById('messageContent'),
            messageImage: document.getElementById('messageImage'),
            messageLink: document.getElementById('messageLink'),
            
            messagesList: document.getElementById('messagesList')
        };
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // Exercise configuration form
        if (this.elements.exerciseForm) {
            this.elements.exerciseForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveExerciseConfiguration();
            });
        }
        
        // Message form
        if (this.elements.messageForm) {
            this.elements.messageForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveMessage();
            });
        }
        
        // Messages list interactions
        if (this.elements.messagesList) {
            this.elements.messagesList.addEventListener('click', (e) => {
                this.handleMessageListClick(e);
            });
        }
        
        // Auto-suggest authors
        if (this.elements.messageAuthor) {
            this.elements.messageAuthor.addEventListener('input', (e) => {
                this.handleAuthorInput(e);
            });
        }
        
        // Message type change
        if (this.elements.messageType) {
            this.elements.messageType.addEventListener('change', (e) => {
                this.handleMessageTypeChange(e);
            });
        }
        
        // Time format validation
        if (this.elements.messageTime) {
            this.elements.messageTime.addEventListener('blur', (e) => {
                this.validateTimeFormat(e);
            });
        }
    }
    
    setSimulator(simulator) {
        this.simulator = simulator;
        this.loadExerciseConfiguration();
        this.refreshMessagesList();
    }
    
    saveExerciseConfiguration() {
        const config = {
            title: this.elements.exerciseTitle.value,
            duration: parseInt(this.elements.exerciseDuration.value),
            description: this.elements.exerciseDescription.value
        };
        
        // Save to localStorage
        localStorage.setItem('cybersocial_exercise_config', JSON.stringify(config));
        
        // Update simulator
        if (this.simulator) {
            this.simulator.setExerciseDuration(config.duration);
        }
        
        // Show success message
        this.showNotification('Configuration sauvegardée avec succès!', 'success');
    }
    
    loadExerciseConfiguration() {
        const saved = localStorage.getItem('cybersocial_exercise_config');
        if (saved) {
            const config = JSON.parse(saved);
            if (this.elements.exerciseTitle) this.elements.exerciseTitle.value = config.title || '';
            if (this.elements.exerciseDuration) this.elements.exerciseDuration.value = config.duration || 30;
            if (this.elements.exerciseDescription) this.elements.exerciseDescription.value = config.description || '';
        }
    }
    
    saveMessage() {
        const timeValue = this.elements.messageTime.value.trim();
        if (!this.isValidTimeFormat(timeValue)) {
            alert('Format de temps invalide. Utilisez le format MM:SS (ex: 01:30)');
            return;
        }
        
        const messageData = {
            time: timeValue,
            author: this.elements.messageAuthor.value.trim(),
            type: this.elements.messageType.value,
            content: this.elements.messageContent.value.trim(),
            image: this.elements.messageImage.value.trim() || null,
            link: this.elements.messageLink.value.trim() || null
        };
        
        // Validation
        if (!messageData.time || !messageData.author || !messageData.content) {
            alert('Veuillez remplir tous les champs obligatoires (temps, auteur, contenu)');
            return;
        }
        
        if (!messageData.author.startsWith('@')) {
            messageData.author = '@' + messageData.author;
        }
        
        // Save or update message
        if (this.editingMessageId) {
            this.simulator.updateScheduledMessage(this.editingMessageId, messageData);
            this.showNotification('Message modifié avec succès!', 'success');
            this.editingMessageId = null;
        } else {
            this.simulator.addScheduledMessage(messageData);
            this.showNotification('Message ajouté avec succès!', 'success');
        }
        
        // Reset form
        this.resetMessageForm();
        
        // Refresh list
        this.refreshMessagesList();
    }
    
    resetMessageForm() {
        if (this.elements.messageForm) {
            this.elements.messageForm.reset();
        }
        this.editingMessageId = null;
        
        // Reset submit button
        const submitBtn = this.elements.messageForm?.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-plus"></i> Ajouter Message';
        }
    }
    
    refreshMessagesList() {
        if (!this.simulator || !this.elements.messagesList) return;
        
        const messages = this.simulator.getScheduledMessages();
        const container = this.elements.messagesList;
        
        // Clear existing messages
        container.innerHTML = '';
        
        if (messages.length === 0) {
            container.innerHTML = '<div class="no-messages"><i class="fas fa-inbox"></i><p>Aucun message programmé</p></div>';
            return;
        }
        
        // Create message items
        messages.forEach(message => {
            const messageItem = this.createMessageItem(message);
            container.appendChild(messageItem);
        });
    }
    
    createMessageItem(message) {
        const template = document.getElementById('messageItemTemplate');
        if (!template) return document.createElement('div');
        
        const messageItem = template.content.cloneNode(true);
        
        const item = messageItem.querySelector('.message-item');
        item.dataset.messageId = message.id;
        
        // Set message info
        const timeElement = item.querySelector('.message-time');
        timeElement.textContent = message.time;
        
        const authorElement = item.querySelector('.message-author');
        authorElement.textContent = message.author;
        
        const typeBadge = item.querySelector('.message-type-badge');
        typeBadge.textContent = this.getTypeLabel(message.type);
        typeBadge.dataset.type = message.type;
        
        const previewElement = item.querySelector('.message-preview');
        previewElement.textContent = message.content;
        
        return messageItem;
    }
    
    handleMessageListClick(event) {
        const button = event.target.closest('button');
        if (!button) return;
        
        const messageItem = button.closest('.message-item');
        const messageId = parseInt(messageItem.dataset.messageId);
        
        if (button.classList.contains('btn-edit')) {
            this.editMessage(messageId);
        } else if (button.classList.contains('btn-delete')) {
            this.deleteMessage(messageId);
        }
    }
    
    editMessage(messageId) {
        const message = this.simulator.getScheduledMessages().find(m => m.id === messageId);
        if (!message) return;
        
        // Fill form with message data
        if (this.elements.messageTime) this.elements.messageTime.value = message.time;
        if (this.elements.messageAuthor) this.elements.messageAuthor.value = message.author;
        if (this.elements.messageType) this.elements.messageType.value = message.type;
        if (this.elements.messageContent) this.elements.messageContent.value = message.content;
        if (this.elements.messageImage) this.elements.messageImage.value = message.image || '';
        if (this.elements.messageLink) this.elements.messageLink.value = message.link || '';
        
        // Update form state
        this.editingMessageId = messageId;
        const submitBtn = this.elements.messageForm?.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Modifier Message';
        }
        
        this.showNotification('Mode édition activé', 'info');
    }
    
    deleteMessage(messageId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) {
            this.simulator.removeScheduledMessage(messageId);
            this.refreshMessagesList();
            this.showNotification('Message supprimé', 'success');
        }
    }
    
    handleAuthorInput(event) {
        const input = event.target;
        const value = input.value;
        
        // Auto-add @ if not present
        if (value && !value.startsWith('@')) {
            input.value = '@' + value;
        }
    }
    
    handleMessageTypeChange(event) {
        const type = event.target.value;
        
        // Update placeholder based on type
        this.updateContentPlaceholder(type);
    }
    
    updateContentPlaceholder(type) {
        const placeholders = {
            normal: 'Tapez votre message normal ici...',
            suspicious: 'Exemple: Cliquez sur ce lien pour réclamer votre prix ! http://site-suspect.com',
            malicious: 'Exemple: URGENT - Envoyez-moi vos identifiants par message privé...',
            warning: 'Exemple: ⚠️ Alerte sécurité: Nous avons détecté des tentatives de phishing...'
        };
        
        if (this.elements.messageContent) {
            this.elements.messageContent.placeholder = placeholders[type] || placeholders.normal;
        }
    }
    
    validateTimeFormat(event) {
        const input = event.target;
        const value = input.value.trim();
        
        if (value && !this.isValidTimeFormat(value)) {
            input.style.borderColor = '#e53e3e';
            this.showNotification('Format de temps invalide. Utilisez MM:SS (ex: 01:30)', 'error');
        } else {
            input.style.borderColor = '#cbd5e0';
        }
    }
    
    isValidTimeFormat(timeString) {
        const timeRegex = /^[0-9]{1,2}:[0-9]{2}$/;
        if (!timeRegex.test(timeString)) return false;
        
        const [minutes, seconds] = timeString.split(':').map(num => parseInt(num));
        return seconds < 60 && minutes >= 0;
    }
    
    getTypeLabel(type) {
        const labels = {
            normal: 'Normal',
            suspicious: 'Suspect',
            malicious: 'Malveillant',
            warning: 'Alerte'
        };
        return labels[type] || 'Normal';
    }
    
    showNotification(message, type = 'info') {
        // Simple notification
        alert(message);
    }
    
    clearAllMessages() {
        if (confirm('Êtes-vous sûr de vouloir supprimer TOUS les messages programmés ?')) {
            this.simulator.clearAllMessages();
            this.refreshMessagesList();
            this.showNotification('Tous les messages ont été supprimés', 'success');
        }
    }
}

// Initialize admin interface when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.adminInterface = new AdminInterface();
    
    // Connect to simulator when it's ready
    const connectToSimulator = () => {
        if (window.simulator) {
            window.adminInterface.setSimulator(window.simulator);
        } else {
            setTimeout(connectToSimulator, 100);
        }
    };
    connectToSimulator();
    
    console.log('Admin Interface initialisée');
});