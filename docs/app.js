const rows = document.getElementById('lead-rows');
const total = document.getElementById('total-count');
const backdrop = document.getElementById('modal-backdrop');
const form = document.getElementById('lead-form');
const error = document.getElementById('form-error');
const toast = document.getElementById('toast');
let leadCount = 3;
const todayLabel = document.getElementById('today-label');
if (todayLabel) todayLabel.textContent = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date()).toUpperCase();
function openModal(){backdrop.classList.remove('hidden');document.getElementById('name').focus();}
function closeModal(){backdrop.classList.add('hidden');error.classList.add('hidden');}
document.getElementById('open-modal').addEventListener('click',openModal);
document.getElementById('close-modal').addEventListener('click',closeModal);
document.getElementById('cancel').addEventListener('click',closeModal);
document.getElementById('search').addEventListener('input',e=>{
  const query=e.target.value.toLowerCase();let visible=0;
  [...rows.querySelectorAll('tr')].forEach(row=>{const match=row.innerText.toLowerCase().includes(query);row.classList.toggle('hidden',!match);if(match)visible++;});
  document.getElementById('empty-state').classList.toggle('hidden',visible!==0);
});
form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const email=document.getElementById('email').value.trim();
  const company=document.getElementById('company').value.trim()||'—';
  if(!name||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){error.classList.remove('hidden');return;}
  error.classList.add('hidden');
  const row=document.createElement('tr');
  for(const value of [name,company,email]){const cell=document.createElement('td');if(value===name){const strong=document.createElement('strong');strong.textContent=value;cell.append(strong);}else{cell.textContent=value;}row.append(cell);}
  const status=document.createElement('td');status.innerHTML='<span class="pill new">New</span>';row.append(status);
  const more=document.createElement('td');more.textContent='•••';row.append(more);rows.prepend(row);
  leadCount++;total.textContent=String(leadCount);form.reset();closeModal();toast.classList.remove('hidden');
  setTimeout(()=>toast.classList.add('hidden'),2400);
});
document.querySelectorAll('.sidebar nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.sidebar nav a').forEach(x=>x.classList.remove('active'));a.classList.add('active');}));
