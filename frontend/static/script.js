const BASE_API_URL = "http://127.0.0.1:8000/api";
let selectedProjectId = null;
let projectCache = []; // Store loaded projects

function renderProjects() {
  let html = '<ul class="list-group">';
  projectCache.forEach(p => {
    html += `<li class="list-group-item list-group-item-action ${selectedProjectId === p.id ? 'active-project' : ''}"
              style="cursor:pointer" 
              onclick="loadTasks(${p.id})">
              <strong>${p.title}</strong> <br><small>${p.description || ''}</small>
             </li>`;
  });
  html += '</ul>';
  document.getElementById('projects').innerHTML = html;
}

function loadProjects(autoSelectFirst = true) {
  fetch(`${BASE_API_URL}/projects/`)
    .then(res => res.json())
    .then(data => {
      projectCache = data;
      renderProjects();

      if (autoSelectFirst && data.length > 0 && !selectedProjectId) {
        loadTasks(data[0].id);
      }
    });
}

function loadTasks(projectId) {
  selectedProjectId = projectId;
  fetch(`${BASE_API_URL}/projects/${projectId}/tasks/`)
    .then(res => res.json())
    .then(data => {
      let html = '<ul class="list-group">';
      data.forEach(t => {
        html += `<li class="list-group-item">
                  <strong>${t.title}</strong> 
                  - <span class="badge bg-info">${t.status}</span>
                  <br><small>${t.description || ''}</small>
                 </li>`;
      });
      html += '</ul>';
      document.getElementById('tasks').innerHTML = html;

      renderProjects(); // refresh highlight
    });
}

function createProject() {
  const title = document.getElementById('projectTitle').value.trim();
  const description = document.getElementById('projectDesc').value.trim();

  if (!title) {
    alert("Project title is required");
    return;
  }

  fetch(`${BASE_API_URL}/projects/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ title, description })
  })
  .then(res => res.json())
  .then(newProject => {
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDesc').value = '';

    // Add to top of project list
    projectCache.unshift(newProject);
    selectedProjectId = newProject.id;

    renderProjects();
    loadTasks(newProject.id);
  });
}

function createTask() {
  if (!selectedProjectId) {
    alert("Select a project first!");
    return;
  }
  const title = document.getElementById('taskTitle').value.trim();
  const description = document.getElementById('taskDesc').value.trim();

  if (!title) {
    alert("Task title is required");
    return;
  }

  fetch(`${BASE_API_URL}/projects/${selectedProjectId}/tasks/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ title, description, status: "todo", priority: "medium" })
  })
  .then(() => {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
    loadTasks(selectedProjectId);
  });
}

loadProjects();
