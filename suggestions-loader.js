// suggestions-loader.js — adapté à 🐱++ Ai

// Charger le dictionnaire depuis un fichier JSON externe
fetch('https://cat-ai.neocities.org/dictionary.json')
  .then(res => {
    if (!res.ok) throw new Error(`Erreur ${res.status}: impossible de charger dictionary.json`);
    return res.json();
  })
  .then(dictionary => {
    const input = document.getElementById('userInput');
    const suggestionsBox = document.getElementById('suggestions');

    if (!input || !suggestionsBox) {
      console.warn("⚠️ Champ de saisie ou zone de suggestions introuvable.");
      return;
    }

    // Nettoyer les suggestions à chaque nouvelle saisie
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      suggestionsBox.innerHTML = '';
      if (query.length < 1) return;

      // Filtrer les clés contenant la requête (insensible à la casse)
      const matches = Object.keys(dictionary)
        .filter(key => key.toLowerCase().includes(query))
        .slice(0, 5); // limiter à 5 suggestions

      // Afficher les suggestions avec le style existant
      matches.forEach(item => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.style.padding = '8px 12px';
        div.style.background = 'var(--user-message)';
        div.style.border = '1px solid var(--border-color)';
        div.style.borderRadius = '6px';
        div.style.cursor = 'pointer';
        div.textContent = item;

        div.addEventListener('click', () => {
          input.value = item;
          suggestionsBox.innerHTML = '';
          input.focus();
        });

        suggestionsBox.appendChild(div);
      });
    });

    // Masquer les suggestions au clic ailleurs
    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.innerHTML = '';
      }
    });
  })
  .catch(err => {
    console.error("❌ Erreur lors du chargement du dictionnaire :", err);
    // Optionnel : afficher une alerte discrète dans l'UI
    const suggestionsBox = document.getElementById('suggestions');
    if (suggestionsBox) {
      suggestionsBox.innerHTML = '<div style="color: #ff6b6b; padding: 8px;">⚠️ Dictionnaire non chargé</div>';
    }
  });