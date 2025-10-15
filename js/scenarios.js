
/**
 * Scenarios (DINUSA only) - self-rendering version
 * This file renders the scenario card immediately on DOMContentLoaded,
 * without waiting for other modules. It still integrates with simulator/admin if present.
 */
class ScenariosManager {
  constructor() {
    this.simulator = null;
    this.adminInterface = null;

    // DOM
    this.elements = {
      scenariosGrid: document.getElementById('scenariosGrid')
    };
    if (this.elements.scenariosGrid) {
      this.elements.scenariosGrid.addEventListener('click', (e) => this.handleScenarioClick(e));
    }

    this.scenarios = this.initializeScenarios();
  }

  setDependencies(simulator, adminInterface) {
    this.simulator = simulator || null;
    this.adminInterface = adminInterface || null;
  }

  initializeScenarios() {
    return [
      {
        id: 'DINUSA',
        title: 'Crise DINUSA - perturbations majeures',
        description: 'Crise cybersécurité affectant l’établissement : flux publics (usagers, patients, médias, personnel non-crise).',
        icon: '🚨',
        iconBg: '#c53030',
        duration: 90,
        messageCount: 16,
        difficulty: 'Avancé',
        messages: [
          { time: '01:00', author: '@antoine75',        content: 'C\'est moi ou il y a un peu plus de monde que d\'habitude à l\'hôpital ?', type: 'warning' },
	  { time: '03:00', author: '@marie_p',          content: 'Le site de l\'hôpital ne répond plus, impossible de prendre un rendez-vous en ligne. Quelqu’un a des infos  ou pas ?', type: 'suspicious' },
          { time: '07:00', author: '@antoine75',        content: 'On vient de nous annoncer que les dossiers sont inaccessibles, attente interminable aux urgences. Quelqu’un confirme ?', type: 'warning' },
          { time: '12:00', author: '@InfosVille',       content: 'Alerte : perturbations massives signalées à l’hôpital central, services administratifs touchés. Nous recherchons des précisions.', type: 'warning' },
          { time: '18:00', author: '@papa_en_attente',  content: 'On nous demande d’apporter nos propres papiers car l’accueil n’a plus accès aux dossiers. C’est inquiétant…', type: 'warning' },
          { time: '25:00', author: '@infirmiere_clem',  content: 'On est obligés d’écrire tout à la main, transferts et comptes rendus bloqués. Trop de risques pour la sécurité des patients si ça dure.', type: 'warning' },
          { time: '30:00', author: '@SAMU_rouge',       content: 'Plusieurs ambulances redirigées : certains transferts refusés tant que l’hôpital ne garantit pas la prise en charge.', type: 'warning' },
          { time: '36:00', author: '@veille_urbain',    content: 'Témoignages d’opérations reportées, familles entassées en salle d’attente. Si c’est une attaque, c’est sérieux.', type: 'suspicious' },
          { time: '42:00', author: '@sante_connectee',  content: 'Si résultats et imageries sont inaccessibles, certains actes ne pourront pas être réalisés. Gros risque de cascade d’effets.', type: 'warning' },
          { time: '50:00', author: '@ActuRegion',       content: 'Plusieurs rendez-vous annulés cet après-midi à l’hôpital central. Les patients sont priés de contacter leur médecin traitant.', type: 'warning' },
          { time: '55:00', author: '@sophie_malade',    content: 'J’attends un traitement depuis 2h et on me dit que le système est « en panne ». On nous laisse sans explication.', type: 'warning' },
          { time: '63:00', author: '@SyndicatSante',    content: 'Le personnel dénonce l’absence d’outils sûrs pour travailler en mode dégradé : risque d’erreurs administratives et cliniques.', type: 'warning' },
          { time: '70:00', author: '@famille_rousseau', content: 'Opération de ma femme reportée sans horaire de reprise. On nous dit seulement « problème informatique ». On stresse.', type: 'warning' },
          { time: '75:00', author: '@on_parle',         content: 'Info (non confirmée) : hôpital victime d’une cyberattaque, pare-feu pris en défaut. Les réseaux sociaux s’emballent.', type: 'suspicious' },
          { time: '82:00', author: '@InfosVille',       content: 'Mise à jour : des patients redirigés vers d’autres établissements. Longues files d’attente aux admissions.', type: 'warning' },
          { time: '88:00', author: '@PatientsUnis',     content: 'Nous demandons des réponses claires pour les patients affectés et des garanties sur la confidentialité des dossiers.', type: 'warning' }
        ]
      }
    ];
  }

  renderScenarios() {
    const container = this.elements.scenariosGrid;
    if (!container) return;
    container.innerHTML = '';

    this.scenarios.forEach(scenario => {
      const card = this.createScenarioCard(scenario);
      container.appendChild(card);
    });
  }

  createScenarioCard(scenario) {
    const card = document.createElement('div');
    card.className = 'scenario-card';
    card.dataset.scenarioId = scenario.id;
    card.innerHTML = `
      <div class="scenario-header">
        <div class="scenario-icon" style="background:${scenario.iconBg || '#2b6cb0'}">${scenario.icon || '📄'}</div>
        <div class="scenario-info">
          <h3 class="scenario-title">${scenario.title}</h3>
          <p class="scenario-desc">${scenario.description}</p>
          <span class="difficulty-badge">${scenario.difficulty || ''}</span>
        </div>
      </div>
      <div class="scenario-meta">
        <div class="scenario-duration"><i class="fas fa-clock"></i> ${scenario.duration} min</div>
        <div class="scenario-messages"><i class="fas fa-comment"></i> ${scenario.messageCount} messages</div>
      </div>
      <button class="apply-scenario-btn">Charger ce scénario</button>
    `;
    return card;
  }

  handleScenarioClick(e) {
    const card = e.target.closest('.scenario-card');
    if (!card) return;
    if (e.target && e.target.classList.contains('apply-scenario-btn')) {
      const id = card.dataset.scenarioId;
      const scenario = this.scenarios.find(s => s.id === id);
      if (scenario) this.loadScenario(scenario);
    }
  }

  loadScenario(scenario) {
    // If simulator exists, populate it; else just notify
    if (window.simulator && typeof window.simulator.clearAllMessages === 'function') {
      window.simulator.clearAllMessages();
      scenario.messages.forEach(m => window.simulator.addScheduledMessage(m));
      if (window.adminInterface && typeof window.adminInterface.setExerciseDetails === 'function') {
        window.adminInterface.setExerciseDetails({
          title: scenario.title,
          duration: scenario.duration,
          description: scenario.description
        });
        if (typeof window.adminInterface.refreshMessagesList === 'function') {
          window.adminInterface.refreshMessagesList();
        }
      }
      alert(`Scénario "${scenario.title}" chargé (${scenario.messageCount} messages).`);
    } else {
      alert(`Scénario "${scenario.title}" prêt (${scenario.messageCount} messages).\nLe simulateur n'est pas encore initialisé.`);
    }
  }
}

// Instantiate ASAP and render immediately
document.addEventListener('DOMContentLoaded', () => {
  window.scenariosManager = new ScenariosManager();
  window.scenariosManager.renderScenarios();
  // If other modules appear later, attach them
  const connect = () => {
    if (window.simulator && window.adminInterface) {
      window.scenariosManager.setDependencies(window.simulator, window.adminInterface);
    } else {
      setTimeout(connect, 200);
    }
  };
  connect();
  console.log('Scenarios (DINUSA) — rendu immédiat — total:', window.scenariosManager.scenarios.length);
});
