const form = document.getElementById('donorForm');
const rows = document.getElementById('donorRows');
const searchInput = document.getElementById('search');
const groupFilter = document.getElementById('filterGroup');
const message = document.getElementById('formMessage');
let donors = [];

async function loadDonors() {
  const response = await fetch('/api/donors');
  donors = await response.json();
  render();
}
function render() {
  const query = searchInput.value.trim().toLowerCase();
  const group = groupFilter.value;
  const filtered = donors.filter(d => (!group || d.bloodGroup === group) && [d.name,d.phone,d.city].some(v => String(v).toLowerCase().includes(query)));
  rows.innerHTML = filtered.map(d => `<tr><td>${escapeHTML(d.name)}<br><small style="color:#8b94a0;font-weight:400">Age ${d.age}</small></td><td><span class="blood">${escapeHTML(d.bloodGroup)}</span></td><td>${escapeHTML(d.phone)}</td><td>${escapeHTML(d.city)}</td><td>${d.lastDonation ? escapeHTML(d.lastDonation) : '—'}</td><td><button class="delete" data-id="${d.id}" title="Remove donor">Delete</button></td></tr>`).join('');
  document.getElementById('empty').classList.toggle('show', filtered.length === 0);
  document.getElementById('total').textContent = donors.length;
  document.getElementById('groups').textContent = new Set(donors.map(d => d.bloodGroup)).size;
  document.getElementById('cities').textContent = new Set(donors.map(d => d.city.toLowerCase())).size;
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
form.addEventListener('submit', async event => {
  event.preventDefault(); message.textContent = '';
  const payload = { name:document.getElementById('name').value.trim(), age:document.getElementById('age').value, bloodGroup:document.getElementById('bloodGroup').value, phone:document.getElementById('phone').value.trim(), city:document.getElementById('city').value.trim(), lastDonation:document.getElementById('lastDonation').value };
  const response = await fetch('/api/donors', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const result = await response.json();
  if (!response.ok) { message.textContent = result.message || 'Unable to add donor.'; return; }
  form.reset(); message.style.color = '#218653'; message.textContent = 'Donor registered successfully.'; await loadDonors();
});
rows.addEventListener('click', async event => {
  const button = event.target.closest('.delete'); if (!button) return;
  if (!confirm('Delete this donor record?')) return;
  const response = await fetch(`/api/donors/${button.dataset.id}`, {method:'DELETE'});
  if (response.ok) await loadDonors();
});
searchInput.addEventListener('input', render); groupFilter.addEventListener('change', render);
document.getElementById('exportBtn').addEventListener('click', () => {
  if (!donors.length) { alert('There are no donor records to export.'); return; }
  const fields = ['name','age','bloodGroup','phone','city','lastDonation'];
  const csv = [fields.join(','), ...donors.map(d => fields.map(k => `"${String(d[k] ?? '').replaceAll('"','""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'blood-donors.csv'; a.click(); URL.revokeObjectURL(url);
});
loadDonors().catch(() => { message.textContent = 'Cannot connect to server. Start Node.js server and refresh.'; });
