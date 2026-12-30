const SUPABASE_URL = 'https://zgkqexzaplzdyuilmhoj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_M_0gphmqtXHzfMCvPQplrg_G9x74TC7';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const loginView = document.getElementById('loginView');
const dashboardView = document.getElementById('dashboardView');

async function checkSession() {
  const { data: { session } } = await db.auth.getSession();
  if (session) {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    loadDashboardData();
  } else {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
  }
}

async function loadDashboardData() {
  await Promise.all([loadLeads(), loadProjects()]);
}

// Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  errEl.textContent = '';

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) {
    errEl.textContent = error.message;
    return;
  }
  checkSession();
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
  await db.auth.signOut();
  checkSession();
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Load Leads
async function loadLeads() {
  const tbody = document.getElementById('leadsTableBody');
  const { data, error } = await db
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">Error: ${error.message}</td></tr>`;
    return;
  }

  document.getElementById('statLeads').textContent = data.length;
  document.getElementById('statNewLeads').textContent = data.filter(l => l.status === 'New').length;

  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-cell">No consultation leads yet.</td></tr>';
    return;
  }

  tbody.innerHTML = data.map(lead => `
    <tr>
      <td>${new Date(lead.created_at).toLocaleDateString('en-IN')}</td>
      <td><strong>${lead.name}</strong></td>
      <td>${lead.phone}<br /><span class="muted">${lead.email}</span></td>
      <td>${lead.project_type || '-'}</td>
      <td>${lead.details || '-'}</td>
      <td>
        <select class="status-select" data-id="${lead.id}">
          ${['New', 'Contacted', 'Site Visit', 'Closed'].map(s =>
            `<option value="${s}" ${lead.status === s ? 'selected' : ''}>${s}</option>`
          ).join('')}
        </select>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.status-select').forEach(sel => {
    sel.addEventListener('change', async () => {
      await db.from('leads').update({ status: sel.value }).eq('id', sel.dataset.id);
      loadLeads();
    });
  });
}

// Load Projects
async function loadProjects() {
  const list = document.getElementById('projectsList');
  const { data, error } = await db
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    list.innerHTML = `<p class="status-msg error">${error.message}</p>`;
    return;
  }

  document.getElementById('statProjects').textContent = data.length;

  if (!data.length) {
    list.innerHTML = '<p class="muted">No projects uploaded yet. Use the form to publish your first real project.</p>';
    return;
  }

  list.innerHTML = data.map(p => `
    <div class="project-row">
      <img src="${p.image_url}" alt="${p.title}" />
      <div>
        <h4>${p.title}</h4>
        <div class="project-meta">${p.category.toUpperCase()} • ${p.location}${p.area ? ' • ' + p.area : ''}</div>
      </div>
      <button class="btn btn-danger btn-sm delete-proj" data-id="${p.id}" data-url="${p.image_url}">Delete</button>
    </div>
  `).join('');

  list.innerHTML = data.map(p => `
  <div class="project-row">
    <img src="${p.image_url}" alt="${p.title}" />
    <div>
      <h4>${p.title}</h4>
      <div class="project-meta">${p.category.toUpperCase()} • ${p.location}${p.area ? ' • ' + p.area : ''}</div>
      <select class="status-select proj-status-select" data-id="${p.id}" style="margin-top:6px;">
        ${['Planning', 'In Progress', 'Completed', 'On Hold'].map(s =>
          `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`
        ).join('')}
      </select>
    </div>
    <button class="btn btn-danger btn-sm delete-proj" data-id="${p.id}">Delete</button>
  </div>
`).join('');

list.querySelectorAll('.proj-status-select').forEach(sel => {
  sel.addEventListener('change', async () => {
    await db.from('projects').update({ status: sel.value }).eq('id', sel.dataset.id);
    loadProjects();
  });
});

  list.querySelectorAll('.delete-proj').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this project from the live portfolio?')) return;
      const { error } = await db.from('projects').delete().eq('id', btn.dataset.id);
      if (!error) loadProjects();
    });
  });
}

// Add Project + Upload Image to Storage
document.getElementById('projectForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById('projStatus');
  const uploadBtn = document.getElementById('uploadBtn');
  const file = document.getElementById('projImage').files[0];
  if (!file) return;

  uploadBtn.disabled = true;
  uploadBtn.textContent = 'Uploading...';
  statusEl.textContent = '';

  try {
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await db.storage
      .from('portfolio-images')
      .upload(fileName, file, { cacheControl: '3600', upsert: false });

    if (uploadError) throw uploadError;

    const { data: pubData } = db.storage
      .from('portfolio-images')
      .getPublicUrl(fileName);

    const materialsRaw = document.getElementById('projMaterials').value;
    const materials = materialsRaw ? materialsRaw.split(',').map(m => m.trim()).filter(Boolean) : [];

    const { error: insertError } = await db.from('projects').insert({
      title: document.getElementById('projTitle').value.trim(),
      category: document.getElementById('projCategory').value,
      location: document.getElementById('projLocation').value.trim(),
      area: document.getElementById('projArea').value.trim(),
      timeline: document.getElementById('projTimeline').value.trim(),
      materials,
      quote: document.getElementById('projQuote').value.trim(),
      description: document.getElementById('projDesc').value.trim(),
      status: document.getElementById('projStatusSelect').value,
      image_url: pubData.publicUrl
    });

    if (insertError) throw insertError;

    statusEl.textContent = 'Project published successfully!';
    statusEl.className = 'status-msg success';
    e.target.reset();
    loadProjects();
  } catch (err) {
    statusEl.textContent = err.message;
    statusEl.className = 'status-msg error';
  } finally {
    uploadBtn.disabled = false;
    uploadBtn.textContent = 'Upload & Publish Project';
  }
});

document.getElementById('refreshLeadsBtn').addEventListener('click', loadLeads);
document.getElementById('refreshProjectsBtn').addEventListener('click', loadProjects);

checkSession();