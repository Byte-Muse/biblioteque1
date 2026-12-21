const API_URL = 'http://127.0.0.1:8000/api/livres';

const tbody = document.getElementById('livres-body');
const messageZone = document.getElementById('message');
const form = document.getElementById('livre-form');
const formErrors = document.getElementById('form-errors');
const modalTitle = document.getElementById('modal-title');
const modal = new bootstrap.Modal(document.getElementById('livreModal'));

const idInput = document.getElementById('livre-id');
const titreInput = document.getElementById('titre');
const auteurInput = document.getElementById('auteur');
const prixInput = document.getElementById('prix');
const quantiteInput = document.getElementById('quantite');

let livres = [];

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

function toNumber(value) {
  return value === '' ? '' : Number(value);
}

async function apiFetch(url, options = {}) {
  const headers = { Accept: 'application/json' };
  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(url, { ...options, headers });

  let data = null;
  try {
    data = await response.json();
  } catch (e) {
  }
  return { ok: response.ok, status: response.status, data };
}


function renderLivres() {
  if (livres.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucun livre dans le catalogue.</td></tr>';
    return;
  }

  tbody.innerHTML = livres.map(livre => `
    <tr>
      <td>${livre.id}</td>
      <td>${escapeHtml(livre.titre)}</td>
      <td>${escapeHtml(livre.auteur)}</td>
      <td>${Number(livre.prix).toFixed(2)}</td>
      <td>${livre.quantite}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-primary" data-action="edit" data-id="${livre.id}">Modifier</button>
        <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${livre.id}">Supprimer</button>
      </td>
    </tr>`).join('');
}

async function loadLivres() {
  try {
    const res = await apiFetch(API_URL);
    if (!res.ok) {
      throw new Error('Réponse ' + res.status);
    }
    livres = res.data.data;
    renderLivres();
  } catch (error) {
    showMessage('Impossible de charger le catalogue. Le serveur est-il démarré ? (' + error.message + ')', 'danger');
  }
}


function clearFormErrors() {
  formErrors.innerHTML = '';
}

function showFormErrors(errors) {
  const messages = Object.values(errors).flat();
  formErrors.innerHTML = `
    <div class="alert alert-danger">
      <ul class="mb-0">${messages.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
    </div>`;
}

function openCreate() {
  clearFormErrors();
  form.reset();
  idInput.value = '';
  modalTitle.textContent = 'Ajouter un livre';
  modal.show();
}

function openEdit(id) {
  const livre = livres.find(l => l.id === Number(id));
  if (!livre) return;

  clearFormErrors();
  idInput.value = livre.id;
  titreInput.value = livre.titre;
  auteurInput.value = livre.auteur;
  prixInput.value = livre.prix;
  quantiteInput.value = livre.quantite;
  modalTitle.textContent = 'Modifier le livre n° ' + livre.id;
  modal.show();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFormErrors();

  const id = idInput.value;
  const isEdit = id !== '';

  const payload = {
    titre: titreInput.value.trim(),
    auteur: auteurInput.value.trim(),
    prix: toNumber(prixInput.value),
    quantite: toNumber(quantiteInput.value),
  };

  try {
    const res = await apiFetch(isEdit ? `${API_URL}/${id}` : API_URL, {
      method: isEdit ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    });

    if (res.status === 422) {
      showFormErrors(res.data.errors);       
      modal.hide();
      showMessage("Ce livre n'existe plus.", 'warning');
      await loadLivres();
      return;
    }
    if (!res.ok) {
      throw new Error('Réponse ' + res.status);
    }

    modal.hide();
    showMessage(isEdit ? 'Livre modifié avec succès.' : 'Livre ajouté avec succès.');
    await loadLivres();                       
  } catch (error) {
    showFormErrors({ erreur: ["Impossible de contacter le serveur : " + error.message] });
  }
});


async function deleteLivre(id) {
  const livre = livres.find(l => l.id === Number(id));
  if (!livre) return;

  if (!confirm(`Supprimer le livre « ${livre.titre} » ?`)) {
    return;                                  
  }

  try {
    const res = await apiFetch(`${API_URL}/${id}`, { method: 'DELETE' });

    if (res.status === 404) {
      showMessage("Ce livre n'existe plus.", 'warning');
    } else if (!res.ok) {
      throw new Error('Réponse ' + res.status);
    } else {
      showMessage('Livre supprimé avec succès.');
    }
    await loadLivres();                       
  } catch (error) {
    showMessage('Suppression impossible : ' + error.message, 'danger');
  }
}

document.getElementById('btn-add').addEventListener('click', openCreate);

tbody.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  if (button.dataset.action === 'edit') openEdit(button.dataset.id);
  if (button.dataset.action === 'delete') deleteLivre(button.dataset.id);
});

loadLivres();