const API_URL = 'http://127.0.0.1:8000/api/livres';

const tbody = document.getElementById('livres-body');
const messageZone = document.getElementById('message');

// messages with bootstraps
function showMessage(text, type = 'success') {
  messageZone.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${text}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
}

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

// create table
function renderLivres(livres) {
  if (livres.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Aucun livre dans le catalogue.</td></tr>';
    return;
  }

  tbody.innerHTML = livres.map(livre => `
    <tr>
      <td>${livre.id}</td>
      <td>${escapeHtml(livre.titre)}</td>
      <td>${escapeHtml(livre.auteur)}</td>
      <td>${Number(livre.prix).toFixed(2)}</td>
      <td>${livre.quantite}</td>
    </tr>`).join('');
}

// get books using api
async function loadLivres() {
  try {
    const response = await fetch(API_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
      throw new Error('Réponse ' + response.status);
    }
    const json = await response.json();
    renderLivres(json.data);
  } catch (error) {
    showMessage('Impossible de charger le catalogue : ' + error.message, 'danger');
  }
}

loadLivres();