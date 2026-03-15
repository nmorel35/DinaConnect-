// Supabase
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_KEY = 'YOUR_PUBLIC_ANON_KEY';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Dashboard
async function loadDashboard() {
  const { data: lignes } = await supabase.from('lignes').select('*');
  const { data: arrets } = await supabase.from('arrets').select('*');
  const { data: alertes } = await supabase.from('alertes').select('*');

  document.getElementById('lignesActives')?.innerText = lignes.filter(l=>l.actif).length;
  document.getElementById('arretsTotal')?.innerText = arrets.length;
  document.getElementById('alertesActives')?.innerText = alertes.length;
  document.getElementById('totalLignes')?.innerText = lignes.length;

  // Inject alertes dans alertes.html
  const container = document.getElementById('alertesContainer');
  if(container){
    container.innerHTML = '';
    alertes.forEach(a => {
      let color = 'green';
      if(a.niveau === 'moyen') color = 'yellow';
      else if(a.niveau === 'élevé') color = 'red';
      const div = document.createElement('div');
      div.className = `bg-${color}-100 border-l-4 border-${color}-500 text-${color}-700 p-4 mb-4`;
      div.innerHTML = `<p class="font-bold">${a.titre}</p><p>${a.description}</p>`;
      container.appendChild(div);
    });
  }
}

loadDashboard();