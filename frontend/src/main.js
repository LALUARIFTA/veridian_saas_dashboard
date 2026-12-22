import { demoData } from './data/demo.js';
import { renderIcons } from './ui/icons.js';

const STORAGE_KEY = `veridian_ops_v2:${new URL('.', document.baseURI).pathname}`;
const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? structuredClone(demoData);
const imageFallback = new URL('./image-fallback.svg', document.baseURI).href;
const mobileMenu = document.getElementById('mobile-menu-toggle');
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => htmlEntities[char]);
}

function replaceUnavailableImage(image) {
  if (image instanceof HTMLImageElement && image.getAttribute('src') && image.src !== imageFallback) {
    image.src = imageFallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateGlobalBadges();
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function switchView(viewId) {
  const panel = document.getElementById(`view-${viewId}`);
  if (!panel) return;

  state.selectedView = viewId;
  saveState();
  document.querySelectorAll('.view-panel').forEach(view => {
    view.classList.toggle('hidden', view !== panel);
  });
  document.querySelectorAll('.nav-item').forEach(item => {
    const active = item.id === `nav-${viewId}`;
    item.classList.toggle('bg-white/10', active);
    item.classList.toggle('text-white', active);
    item.classList.toggle('text-[#9EB3AE]', !active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  document.getElementById('mobile-view-title').textContent = panel.querySelector('h1').textContent;
  document.getElementById('views-container').scrollTop = 0;
  setMobileSidebar(false);
}

function setMobileSidebar(open) {
  const sidebar = document.getElementById('main-sidebar');
  sidebar.classList.toggle('invisible', !open);
  sidebar.classList.toggle('-translate-x-full', !open);
  document.getElementById('mobile-sidebar-backdrop').classList.toggle('hidden', !open);
  mobileMenu.setAttribute('aria-expanded', String(open));
}

function toggleMobileSidebar() {
  setMobileSidebar(mobileMenu.getAttribute('aria-expanded') !== 'true');
}

function toggleWorkspaceDropdown() {
  const drop = document.getElementById('workspace-dropdown');
  drop.classList.toggle('hidden');
}

function filterByPinnedProperty(propName) {
  switchView('maintenance');
  const select = document.getElementById('m-property-select');
  if (select) {
    select.value = propName;
    filterWorkOrders();
  }
  showToast(`Filtered for ${propName}`);
}

// UPDATE SIDEBAR BADGES
function updateGlobalBadges() {
  const appBadge = document.getElementById('badge-approvals');
  if (appBadge) appBadge.textContent = state.approvals.length;

  const maintBadge = document.getElementById('badge-maintenance');
  const atRiskCount = state.workOrders.filter(w => w.atRisk).length;
  if (maintBadge) maintBadge.textContent = atRiskCount;

  const agentText = document.getElementById('agents-status-text');
  const runningCount = state.agents.filter(a => a.running).length;
  const status = `${runningCount} agent${runningCount !== 1 ? 's' : ''} running`;
  agentText.textContent = status;
  document.getElementById('agents-subtitle').textContent =
    `${status} · 128 tasks this week · 92% cleared by your policies`;
}

// SYNC ANIMATION
function triggerSyncAnimation() {
  const spinner = document.getElementById('sync-spinner');
  const label = document.getElementById('sync-status-label');
  spinner.classList.add('animate-spin', 'opacity-100');
  label.textContent = 'Syncing RentFlow...';
  setTimeout(() => {
    spinner.classList.remove('animate-spin', 'opacity-100');
    label.textContent = 'Synced just now';
    showToast('RentFlow sync completed successfully!');
  }, 1200);
}

// ==========================================
// MAINTENANCE VIEW FUNCTIONS
// ==========================================
function renderWorkOrdersTable() {
  const atRiskBody = document.getElementById('table-body-at-risk');
  const onTrackBody = document.getElementById('table-body-on-track');
  if (!atRiskBody || !onTrackBody) return;

  const atRiskOrders = state.workOrders.filter(w => w.atRisk);
  const onTrackOrders = state.workOrders.filter(w => !w.atRisk);

  document.getElementById('at-risk-count').textContent = atRiskOrders.length;
  document.getElementById('on-track-count').textContent = onTrackOrders.length;

  atRiskBody.innerHTML = atRiskOrders.map(w => renderWorkOrderRow(w)).join('');
  onTrackBody.innerHTML = onTrackOrders.map(w => renderWorkOrderRow(w)).join('');
  renderIcons(atRiskBody);
  renderIcons(onTrackBody);
}

function renderWorkOrderRow(w) {
  const priorityBadge = w.priority === 'Emergency' ? 'bg-rose-100 text-rose-800' :
                       w.priority === 'Urgent' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700';

  return `
    <tr class="hover:bg-slate-50 transition-colors">
      <td class="py-3 px-4 text-center">
        <input type="checkbox" value="${w.id}" onchange="toggleWorkOrderSelect()" class="wo-checkbox rounded border-slate-300 text-emerald-600 focus:ring-emerald-500">
      </td>
      <td class="py-3 px-4">
        <div class="font-bold text-slate-900">${escapeHtml(w.title)}</div>
        <div class="text-[11px] text-slate-400">${escapeHtml(w.property)}</div>
      </td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityBadge}">${w.priority}</span>
      </td>
      <td class="py-3 px-4 font-medium text-slate-600">${w.status}</td>
      <td class="py-3 px-4 text-slate-600">${w.assigned}</td>
      <td class="py-3 px-4 font-bold ${w.atRisk ? 'text-amber-600' : 'text-slate-500'}">${w.sla}</td>
      <td class="py-3 px-4 text-right space-x-1">
        <button onclick="editWorkOrder(${w.id})" class="p-1 text-slate-400 hover:text-slate-700 rounded"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
        <button onclick="deleteWorkOrder(${w.id})" class="p-1 text-slate-400 hover:text-rose-600 rounded"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
      </td>
    </tr>
  `;
}

function selectWeekBar(label, requests, selfHelp, el) {
  document.querySelectorAll('.bar-group').forEach(b => b.classList.remove('ring-2', 'ring-emerald-500'));
  el.classList.add('ring-2', 'ring-emerald-500');
  const callout = document.getElementById('bar-callout');
  document.getElementById('callout-text').textContent = `${label} · ${requests} requests, ${selfHelp} self help`;
}

function filterByCategory(cat) {
  document.getElementById('donut-center-lbl').textContent = cat;
  const count = state.workOrders.filter(w => w.category === cat).length;
  document.getElementById('donut-center-val').textContent = `${count} tasks`;
  showToast(`Filtered view for ${cat}`);
}

function setMaintenanceStatusFilter(status) {
  state.maintenanceFilter = status;
  showToast(`Filter set to: ${status}`);
}

function filterWorkOrders() {
  const search = document.getElementById('maintenance-search').value.toLowerCase();
  const prop = document.getElementById('m-property-select').value;
  
  const filtered = state.workOrders.filter(w => {
    const matchesSearch = w.title.toLowerCase().includes(search) || w.property.toLowerCase().includes(search);
    const matchesProp = prop === 'ALL' || w.property.includes(prop);
    return matchesSearch && matchesProp;
  });

  const atRiskBody = document.getElementById('table-body-at-risk');
  const onTrackBody = document.getElementById('table-body-on-track');
  
  atRiskBody.innerHTML = filtered.filter(w => w.atRisk).map(w => renderWorkOrderRow(w)).join('');
  onTrackBody.innerHTML = filtered.filter(w => !w.atRisk).map(w => renderWorkOrderRow(w)).join('');
  renderIcons(atRiskBody);
  renderIcons(onTrackBody);
}

// WORK ORDER CRUD
function openCreateWorkOrderModal() {
  document.getElementById('modal-wo-title').textContent = 'New Work Order';
  document.getElementById('wo-id').value = '';
  document.getElementById('form-work-order').reset();
  document.getElementById('modal-work-order').classList.remove('hidden');
}

function editWorkOrder(id) {
  const w = state.workOrders.find(item => item.id === id);
  if (!w) return;
  document.getElementById('modal-wo-title').textContent = 'Edit Work Order';
  document.getElementById('wo-id').value = w.id;
  document.getElementById('wo-title-input').value = w.title;
  document.getElementById('wo-property-input').value = w.property;
  document.getElementById('wo-priority-input').value = w.priority;
  document.getElementById('wo-status-input').value = w.status;
  document.getElementById('wo-category-input').value = w.category;
  document.getElementById('modal-work-order').classList.remove('hidden');
}

function closeWorkOrderModal() {
  document.getElementById('modal-work-order').classList.add('hidden');
}

function saveWorkOrder(e) {
  e.preventDefault();
  const id = document.getElementById('wo-id').value;
  const title = document.getElementById('wo-title-input').value;
  const property = document.getElementById('wo-property-input').value;
  const priority = document.getElementById('wo-priority-input').value;
  const status = document.getElementById('wo-status-input').value;
  const category = document.getElementById('wo-category-input').value;

  if (id) {
    const index = state.workOrders.findIndex(w => w.id == id);
    if (index !== -1) {
      state.workOrders[index] = { ...state.workOrders[index], title, property, priority, status, category };
    }
  } else {
    const newObj = {
      id: Date.now(),
      title, property, priority, status, category,
      assigned: 'Maintenance agent',
      sla: '24h left',
      updated: 'Just now',
      atRisk: priority === 'Emergency'
    };
    state.workOrders.unshift(newObj);
  }
  saveState();
  renderWorkOrdersTable();
  closeWorkOrderModal();
  showToast('Work order saved successfully');
}

function deleteWorkOrder(id) {
  if (confirm('Are you sure you want to delete this work order?')) {
    state.workOrders = state.workOrders.filter(w => w.id !== id);
    saveState();
    renderWorkOrdersTable();
    showToast('Work order deleted');
  }
}

function toggleSelectAllWorkOrders(master) {
  document.querySelectorAll('.wo-checkbox').forEach(cb => cb.checked = master.checked);
  toggleWorkOrderSelect();
}

function toggleWorkOrderSelect() {
  const checked = document.querySelectorAll('.wo-checkbox:checked');
  const bar = document.getElementById('bulk-action-bar');
  if (checked.length > 0) {
    bar.classList.remove('hidden');
    document.getElementById('bulk-selected-count').textContent = `${checked.length} items selected`;
  } else {
    bar.classList.add('hidden');
  }
}

function bulkDeleteWorkOrders() {
  const checkedIds = Array.from(document.querySelectorAll('.wo-checkbox:checked')).map(cb => parseInt(cb.value));
  state.workOrders = state.workOrders.filter(w => !checkedIds.includes(w.id));
  saveState();
  renderWorkOrdersTable();
  document.getElementById('bulk-action-bar').classList.add('hidden');
  showToast(`Deleted ${checkedIds.length} work orders`);
}

function bulkMarkDone() {
  showToast('Selected work orders marked as Done');
  document.getElementById('bulk-action-bar').classList.add('hidden');
}

// DRAWERS & MODALS
function openSelfHelpDrawer() { document.getElementById('drawer-selfhelp').classList.remove('hidden'); }
function closeSelfHelpDrawer() { document.getElementById('drawer-selfhelp').classList.add('hidden'); }
function openActivityLogDrawer() { document.getElementById('drawer-activity').classList.remove('hidden'); }
function closeActivityLogDrawer() { document.getElementById('drawer-activity').classList.add('hidden'); }

// ==========================================
// LEASING VIEW FUNCTIONS (KANBAN & DRAG DROP)
// ==========================================
const STAGES = ['Inquiry', 'Tour booked', 'Applied', 'Approved', 'Lease signed'];

function toggleLeasingViewMode(mode) {
  const board = document.getElementById('leasing-kanban-container');
  const list = document.getElementById('leasing-list-container');
  const btnBoard = document.getElementById('leasing-mode-board');
  const btnList = document.getElementById('leasing-mode-list');

  if (mode === 'board') {
    board.classList.remove('hidden');
    list.classList.add('hidden');
    btnBoard.className = 'px-3 py-1.5 rounded-full text-xs font-bold bg-white text-slate-800 shadow-sm transition-all';
    btnList.className = 'px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:text-slate-900 transition-all';
  } else {
    board.classList.add('hidden');
    list.classList.remove('hidden');
    btnList.className = 'px-3 py-1.5 rounded-full text-xs font-bold bg-white text-slate-800 shadow-sm transition-all';
    btnBoard.className = 'px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:text-slate-900 transition-all';
  }
}

function renderLeasingBoard() {
  const container = document.getElementById('leasing-kanban-container');
  if (!container) return;

  container.innerHTML = STAGES.map(stage => {
    const stageLeads = state.leads.filter(l => l.stage === stage);
    return `
      <div class="kanban-col bg-slate-100/70 p-3 rounded-2xl border border-slate-200/60 flex flex-col min-h-[500px]"
           ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)" ondrop="handleDrop(event, '${stage}')">
        <div class="flex items-center justify-between mb-3 px-1">
          <span class="text-xs font-bold text-slate-700">${stage}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-200 text-slate-700">${stageLeads.length}</span>
        </div>
        <div class="space-y-2 flex-1">
          ${stageLeads.map(lead => renderKanbanCard(lead)).join('')}
        </div>
      </div>
    `;
  }).join('');
  renderIcons(container);
}

function renderKanbanCard(lead) {
  return `
    <div draggable="true" ondragstart="handleDragStart(event, ${lead.id})" onclick="editLead(${lead.id})"
         class="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all space-y-2">
      <div class="flex items-center space-x-2.5">
        <img src="${lead.avatar}" class="w-7 h-7 rounded-full object-cover" alt="" loading="lazy" decoding="async">
        <div class="truncate">
          <div class="text-xs font-bold text-slate-900 leading-tight truncate">${escapeHtml(lead.name)}</div>
          <div class="text-[10px] text-slate-400 truncate">${escapeHtml(lead.property)}</div>
        </div>
      </div>
      <div class="flex items-center justify-between text-[10px] pt-1 border-t border-slate-100">
        <span class="text-slate-500 font-medium">${lead.daysInStage} in stage</span>
        <span class="font-extrabold text-emerald-700">${escapeHtml(lead.rent)}</span>
      </div>
    </div>
  `;
}

function renderLeasingList() {
  const body = document.getElementById('leasing-list-body');
  if (!body) return;
  body.innerHTML = state.leads.map(l => `
    <tr class="hover:bg-slate-50 transition-colors">
      <td class="py-3 px-4 font-bold text-slate-900 flex items-center space-x-2">
        <img src="${l.avatar}" class="w-6 h-6 rounded-full object-cover" alt="" loading="lazy" decoding="async">
        <span>${escapeHtml(l.name)}</span>
      </td>
      <td class="py-3 px-4 text-slate-600">${escapeHtml(l.property)}</td>
      <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">${l.stage}</span></td>
      <td class="py-3 px-4 font-bold text-emerald-700">${escapeHtml(l.rent)}</td>
      <td class="py-3 px-4 text-slate-500">${l.daysInStage}</td>
      <td class="py-3 px-4 text-right">
        <button onclick="editLead(${l.id})" class="p-1 text-slate-400 hover:text-slate-700"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
        <button onclick="deleteLead(${l.id})" class="p-1 text-slate-400 hover:text-rose-600"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
      </td>
    </tr>
  `).join('');
  renderIcons(body);
}

// HTML5 DRAG AND DROP
let draggedLeadId = null;
function handleDragStart(e, id) { draggedLeadId = id; e.dataTransfer.effectAllowed = 'move'; }
function handleDragOver(e) { e.preventDefault(); e.currentTarget.classList.add('drag-over'); }
function handleDragLeave(e) { e.currentTarget.classList.remove('drag-over'); }
function handleDrop(e, newStage) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  if (draggedLeadId) {
    const lead = state.leads.find(l => l.id === draggedLeadId);
    if (lead) {
      lead.stage = newStage;
      lead.daysInStage = 'Just now';
      saveState();
      renderLeasingBoard();
      renderLeasingList();
      showToast(`Moved ${lead.name} to "${newStage}"`);
    }
  }
}

// LEAD CRUD
function openAddLeadModal() {
  document.getElementById('modal-lead-title').textContent = 'Add Lead';
  document.getElementById('lead-id').value = '';
  document.getElementById('form-lead').reset();
  document.getElementById('modal-lead').classList.remove('hidden');
}

function editLead(id) {
  const lead = state.leads.find(l => l.id === id);
  if (!lead) return;
  document.getElementById('modal-lead-title').textContent = 'Edit Lead';
  document.getElementById('lead-id').value = lead.id;
  document.getElementById('lead-name-input').value = lead.name;
  document.getElementById('lead-property-input').value = lead.property;
  document.getElementById('lead-stage-input').value = lead.stage;
  document.getElementById('lead-rent-input').value = lead.rent;
  document.getElementById('modal-lead').classList.remove('hidden');
}

function closeLeadModal() { document.getElementById('modal-lead').classList.add('hidden'); }

function saveLead(e) {
  e.preventDefault();
  const id = document.getElementById('lead-id').value;
  const name = document.getElementById('lead-name-input').value;
  const property = document.getElementById('lead-property-input').value;
  const stage = document.getElementById('lead-stage-input').value;
  const rent = document.getElementById('lead-rent-input').value;

  if (id) {
    const idx = state.leads.findIndex(l => l.id == id);
    if (idx !== -1) state.leads[idx] = { ...state.leads[idx], name, property, stage, rent };
  } else {
    state.leads.unshift({
      id: Date.now(), name, property, stage, rent, daysInStage: 'Today',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80'
    });
  }
  saveState();
  renderLeasingBoard();
  renderLeasingList();
  closeLeadModal();
  showToast('Lead record updated');
}

function deleteLead(id) {
  if (confirm('Delete lead?')) {
    state.leads = state.leads.filter(l => l.id !== id);
    saveState();
    renderLeasingBoard();
    renderLeasingList();
    showToast('Lead deleted');
  }
}

// ==========================================
// AGENTS & POLICIES VIEW FUNCTIONS
// ==========================================
function renderAgentsGrid() {
  const container = document.getElementById('agent-cards-container');
  if (!container) return;

  container.innerHTML = state.agents.map(a => `
    <div class="bg-white rounded-2xl p-5 border border-[#E4EBE8] shadow-[0_1px_3px_rgba(6,20,18,0.04)] space-y-4 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 shrink-0 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              ${a.name[0]}
            </div>
            <div>
              <h3 class="text-sm font-bold text-slate-900">${a.name}</h3>
              <p class="text-[10px] text-slate-400">${a.desc}</p>
            </div>
          </div>
          <button onclick="toggleAgentState('${a.id}')" class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-all ${a.running ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' : 'bg-rose-100 text-rose-800 hover:bg-rose-200'}">
            ${a.running ? '• Running' : '• Paused'}
          </button>
        </div>

        <div class="grid grid-cols-3 gap-2 my-3">
          ${a.metrics.map(m => `
            <div class="bg-slate-50 p-1.5 rounded-lg text-center">
              <span class="text-[10px] font-bold text-slate-700 block">${m}</span>
            </div>
          `).join('')}
        </div>

        <div class="space-y-2 text-xs pt-2 border-t border-slate-100">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">Acts on its own:</span>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              ${a.actsOwn.map(r => `<li class="flex items-center space-x-1.5"><i data-lucide="check" class="w-3 h-3 text-emerald-500"></i><span>${r}</span></li>`).join('')}
            </ul>
          </div>
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-700 block mb-1">Always asks you:</span>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              ${a.alwaysAsks.map(r => `<li class="flex items-center space-x-1.5"><i data-lucide="shield-alert" class="w-3 h-3 text-amber-500"></i><span>${r}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
        <span>${a.updated}</span>
        <button onclick="showToast('Rule editor modal opened')" class="text-emerald-700 font-bold hover:underline">Edit rules</button>
      </div>
    </div>
  `).join('');

  const bulkToggle = document.getElementById('toggle-all-agents-btn');
  bulkToggle.innerHTML = state.agents.some(agent => agent.running)
    ? '<i data-lucide="pause-circle" class="w-4 h-4"></i><span>Pause all agents</span>'
    : '<i data-lucide="play-circle" class="w-4 h-4"></i><span>Resume all agents</span>';
  renderIcons(container);
  renderIcons(bulkToggle);
}

function toggleAgentState(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (agent) {
    agent.running = !agent.running;
    saveState();
    renderAgentsGrid();
    showToast(`${agent.name} is now ${agent.running ? 'Running' : 'Paused'}`);
  }
}

function toggleAllAgents() {
  const resume = !state.agents.some(agent => agent.running);
  state.agents.forEach(agent => { agent.running = resume; });
  saveState();
  renderAgentsGrid();
  showToast(resume ? 'All agents resumed' : 'All agents paused');
}

function toggleGuardrail(key, checked) {
  state.guardrails[key] = checked;
  saveState();
  showToast('Guardrail setting updated');
}

function openGuardrailsModal() { showToast('Guardrails configuration opened'); }

// ==========================================
// APPROVALS VIEW FUNCTIONS (MASTER-DETAIL)
// ==========================================
function renderApprovalsQueue() {
  const list = document.getElementById('approvals-queue-list');
  const clearedList = document.getElementById('cleared-items-list');
  if (!list) return;

  document.getElementById('app-count-all').textContent = state.approvals.length;

  // Render Pending Approvals
  list.innerHTML = state.approvals.map(app => `
    <div onclick="selectApproval(${app.id})" class="p-3.5 rounded-2xl bg-white border cursor-pointer transition-all space-y-2 shadow-sm ${app.id === state.activeApprovalId ? 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50/20' : 'border-[#E4EBE8] hover:border-slate-300'}">
      <div class="flex items-center justify-between">
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">${app.tag}</span>
        <span class="text-[10px] text-slate-400 font-medium">${app.time}</span>
      </div>
      <div class="font-bold text-slate-900 text-xs leading-snug">${app.title}</div>
      <div class="flex items-center justify-between text-[11px] text-slate-500 pt-1">
        <span>${app.property}</span>
        <span class="font-bold text-emerald-700">${app.quote}</span>
      </div>
    </div>
  `).join('');

  // Render Cleared Items
  if (clearedList) {
    clearedList.innerHTML = state.clearedApprovals.map(c => `
      <div class="p-2.5 bg-white rounded-xl border border-slate-200/60 flex items-center justify-between text-xs">
        <div class="truncate pr-2">
          <div class="font-bold text-slate-800 truncate">${c.title}</div>
          <div class="text-[10px] text-slate-400">${c.time}</div>
        </div>
        <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800 shrink-0">Cleared</span>
      </div>
    `).join('');
  }

  renderApprovalInspector();
}

function selectApproval(id) {
  state.activeApprovalId = id;
  saveState();
  renderApprovalsQueue();
}

function renderApprovalInspector() {
  const inspector = document.getElementById('approval-inspector');
  if (!inspector) return;

  const app = state.approvals.find(a => a.id === state.activeApprovalId) || state.approvals[0];

  if (!app) {
    inspector.innerHTML = `<div class="p-8 text-center text-slate-400 text-xs">No pending approvals to review. All caught up!</div>`;
    return;
  }

  inspector.innerHTML = `
    <div class="flex items-center justify-between pb-4 border-b border-slate-100">
      <div class="flex items-center space-x-2">
        <span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800">${app.tag}</span>
        <span class="text-xs text-slate-400 font-medium">${app.time}</span>
      </div>
      <a href="#" onclick="switchView('cases')" class="text-xs font-bold text-emerald-700 hover:underline">Open case #${app.id} ›</a>
    </div>

    <div>
      <h2 class="text-lg font-extrabold text-slate-900 leading-tight">${app.title}</h2>
      <p class="text-xs text-slate-500 mt-1">${app.property} · Category: ${app.category}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      <!-- Proposed Action Box -->
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="font-extrabold text-slate-800 text-xs uppercase tracking-wider text-emerald-800">Proposed Action Details</div>
        <div class="flex justify-between"><span class="text-slate-500">Target/Vendor:</span><span class="font-bold text-slate-800">${app.vendor}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Estimated Cost:</span><span class="font-bold text-emerald-700">${app.quote}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Visit Window:</span><span class="font-bold text-slate-800">${app.visitWindow}</span></div>
      </div>

      <!-- Why Agent Chose This -->
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="font-extrabold text-slate-800 text-xs uppercase tracking-wider text-emerald-800">Agent Reasoning</div>
        <ul class="space-y-1.5 text-slate-600">
          ${app.agentWhy.map(reason => `<li class="flex items-start space-x-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0"></i><span>${reason}</span></li>`).join('')}
        </ul>
      </div>
    </div>

    <!-- Resident Report Card -->
    <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
      <div class="flex items-center space-x-3">
        <img src="${app.residentAvatar}" class="w-8 h-8 rounded-full object-cover" alt="" loading="lazy" decoding="async">
        <div>
          <div class="font-bold text-slate-900 text-xs">${app.residentName}</div>
          <div class="text-[10px] text-slate-400">Resident Report</div>
        </div>
      </div>
      <p class="text-xs text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-100 font-medium">"${app.residentMsg}"</p>
      ${app.residentPhoto ? `
        <div>
          <span class="text-[10px] font-bold text-slate-400 block mb-1">Attached Photo Evidence (Click to enlarge):</span>
          <img src="${app.residentPhoto}" onclick="openLightboxModal('${app.residentPhoto}')" class="w-full h-32 object-cover rounded-xl border border-slate-200 cursor-pointer hover:opacity-90 transition-opacity" alt="Resident evidence" loading="lazy" decoding="async">
        </div>
      ` : ''}
    </div>

    <!-- Action Buttons -->
    <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
      <button onclick="rejectApproval(${app.id})" class="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold transition-all">Reject Request</button>
      <div class="flex space-x-2">
        <button onclick="editApprovalDetails(${app.id})" class="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all">Edit Details</button>
        <button onclick="approveAction(${app.id})" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center space-x-1.5">
          <span>Approve & Send</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;
  renderIcons(inspector);
}

function approveAction(id) {
  const idx = state.approvals.findIndex(a => a.id === id);
  if (idx !== -1) {
    const item = state.approvals[idx];
    state.clearedApprovals.unshift({ id: item.id, title: `Approved: ${item.title}`, time: 'Just now', category: item.category });
    state.approvals.splice(idx, 1);
    state.activeApprovalId = state.approvals[0] ? state.approvals[0].id : null;
    saveState();
    renderApprovalsQueue();
    showToast('Approval submitted & agent task executed!', true);
  }
}

function rejectApproval(id) {
  if (confirm('Reject this approval request?')) {
    state.approvals = state.approvals.filter(a => a.id !== id);
    state.activeApprovalId = state.approvals[0] ? state.approvals[0].id : null;
    saveState();
    renderApprovalsQueue();
    showToast('Approval rejected');
  }
}

function undoLastClearedApproval() {
  if (state.clearedApprovals.length > 0) {
    const last = state.clearedApprovals.shift();
    state.approvals.push({
      id: last.id,
      title: last.title.replace('Approved: ', ''),
      property: 'Restored Item',
      category: last.category || 'Maintenance',
      tag: 'Restored',
      time: 'Just now',
      quote: '$500',
      vendor: 'Agent Dispatch',
      visitWindow: 'Scheduled',
      residentName: 'Resident',
      residentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80',
      residentMsg: 'Restored from cleared policy queue.',
      agentWhy: ['Restored by portfolio manager undo']
    });
    saveState();
    renderApprovalsQueue();
    showToast('Undone! Approval restored to queue.');
  }
}

function filterApprovals(cat) {
  showToast(`Filter set to ${cat}`);
}

function openNewApprovalModal() { showToast('New approval draft modal opened'); }
function editApprovalDetails(id) { showToast(`Editing approval details for #${id}`); }
function openClearedModal() { showToast('Cleared actions history opened'); }

// LIGHTBOX
function openLightboxModal(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('modal-lightbox').classList.remove('hidden');
}
function closeLightboxModal() {
  document.getElementById('modal-lightbox').classList.add('hidden');
}

// TOAST SYSTEM WITH UNDO
function showToast(message, hasUndo = false) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto bg-[#0C2924] text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-semibold flex items-center justify-between space-x-3 border border-emerald-500/30 animate-fade-up';
  toast.innerHTML = `
    <div class="flex items-center space-x-2">
      <i data-lucide="check-circle" class="w-4 h-4 text-emerald-400"></i>
      <span>${escapeHtml(message)}</span>
    </div>
    ${hasUndo ? `<button onclick="undoLastClearedApproval(); this.parentElement.remove();" class="text-emerald-300 underline text-[11px]">Undo</button>` : ''}
  `;

  container.appendChild(toast);
  renderIcons(toast);

  setTimeout(() => {
    toast.classList.add('opacity-0', 'transition-opacity');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Expose callbacks referenced by the HTML and the generated dashboard controls.
Object.assign(window, {
  approveAction, bulkDeleteWorkOrders, bulkMarkDone, closeActivityLogDrawer,
  closeLeadModal, closeLightboxModal, closeSelfHelpDrawer, closeWorkOrderModal,
  deleteLead, deleteWorkOrder, editApprovalDetails, editLead, editWorkOrder,
  filterApprovals, filterByCategory, filterByPinnedProperty, filterWorkOrders,
  handleDragLeave, handleDragOver, handleDragStart, handleDrop,
  openActivityLogDrawer, openAddLeadModal, openClearedModal, openCreateWorkOrderModal,
  openGuardrailsModal, openLightboxModal, openNewApprovalModal, openSelfHelpDrawer,
  rejectApproval, resetDemoData, saveLead, saveWorkOrder, selectApproval, selectWeekBar,
  setMaintenanceStatusFilter, showToast, switchView, toggleAgentState, toggleAllAgents,
  toggleGuardrail, toggleLeasingViewMode, toggleMobileSidebar, toggleSelectAllWorkOrders,
  toggleWorkOrderSelect, toggleWorkspaceDropdown, triggerSyncAnimation, undoLastClearedApproval,
});

document.addEventListener('error', event => replaceUnavailableImage(event.target), true);
for (const image of document.images) {
  if (image.complete && !image.naturalWidth) replaceUnavailableImage(image);
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileMenu.getAttribute('aria-expanded') === 'true') {
    setMobileSidebar(false);
    mobileMenu.focus();
  }
});

renderIcons();
renderWorkOrdersTable();
renderLeasingBoard();
renderLeasingList();
renderAgentsGrid();
renderApprovalsQueue();
document.getElementById('guardrail-disclose').checked = state.guardrails.disclose;
document.getElementById('guardrail-quiet').checked = state.guardrails.quiet;
switchView(state.selectedView || demoData.selectedView);
