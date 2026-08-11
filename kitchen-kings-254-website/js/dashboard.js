/* KK254 Dashboard — staff-only logic */
(function(){
  const DASH_PASSWORD = 'admin2026';
  const SESSION_KEY = 'kk254_admin_session';

  const loginScreen = document.getElementById('login-screen');
  const dashShell = document.getElementById('dash-shell');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');

  function showDashboard(){
    loginScreen.style.display = 'none';
    dashShell.style.display = 'flex';
    initDashboardData();
  }

  if (sessionStorage.getItem(SESSION_KEY) === '1'){
    showDashboard();
  }

  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const pw = document.getElementById('dash-password').value;
    if (pw === DASH_PASSWORD){
      sessionStorage.setItem(SESSION_KEY, '1');
      loginError.style.display = 'none';
      showDashboard();
    } else {
      loginError.style.display = 'block';
    }
  });

  document.getElementById('logout-btn').addEventListener('click', function(e){
    e.preventDefault();
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  });

  /* ---------------- TABS ---------------- */
  document.querySelectorAll('.dash-nav a[data-tab]').forEach(link=>{
    link.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelectorAll('.dash-nav a[data-tab]').forEach(a=>a.classList.remove('active'));
      this.classList.add('active');
      document.querySelectorAll('.dash-tab').forEach(t=> t.style.display = 'none');
      document.getElementById('tab-' + this.dataset.tab).style.display = 'block';
    });
  });

  /* ---------------- HELPERS ---------------- */
  function esc(str){
    return (str || '').toString().replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function fmtDate(d){
    if (!d) return '—';
    if (typeof d === 'object' && d.toDate) d = d.toDate();
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return esc(d);
    return dt.toLocaleDateString('en-KE', {day:'2-digit', month:'short', year:'numeric'});
  }
  function statusBadge(status){
    const cls = status === 'confirmed' || status === 'done' ? 'badge-done'
              : status === 'cancelled' ? 'badge-cancel'
              : 'badge-new';
    return `<span class="badge ${cls}">${esc(status || 'new')}</span>`;
  }
  function statusSelect(current, onChange){
    const sel = document.createElement('select');
    sel.style.minWidth = '120px';
    ['new','confirmed','done','cancelled'].forEach(s=>{
      const opt = document.createElement('option');
      opt.value = s; opt.textContent = s;
      if (s === (current || 'new')) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', ()=> onChange(sel.value));
    return sel;
  }

  /* ---------------- DATA WIRING ---------------- */
  let allBookings = [];
  let allInquiries = [];

  function initDashboardData(){
    document.getElementById('backend-badge').textContent =
      window.KK254DB.usingFirebase ? '● Connected to Firebase — shared across all visitors' : '● Local demo mode — data stored in this browser only';

    window.KK254DB.watchVisitorCount(count=>{
      document.getElementById('stat-visitors').textContent = count;
    });

    window.KK254DB.watchBookings(items=>{
      allBookings = items;
      document.getElementById('stat-bookings').textContent = items.length;
      renderOverviewBookings(items);
      renderBookingsTable(items);
    });

    window.KK254DB.watchInquiries(items=>{
      allInquiries = items;
      document.getElementById('stat-inquiries').textContent = items.length;
      renderOverviewInquiries(items);
      renderInquiriesTable(items);
    });

    window.KK254DB.watchGallery(renderGalleryManage);
  }

  function renderOverviewBookings(items){
    const tbody = document.getElementById('overview-bookings');
    if (!items.length){ tbody.innerHTML = `<tr><td colspan="4" class="muted">No bookings yet.</td></tr>`; return; }
    tbody.innerHTML = items.slice(0,5).map(b=>`
      <tr><td>${esc(b.name)}</td><td>${esc(b.service)}</td><td>${fmtDate(b.date)}</td><td>${statusBadge(b.status)}</td></tr>
    `).join('');
  }
  function renderOverviewInquiries(items){
    const tbody = document.getElementById('overview-inquiries');
    if (!items.length){ tbody.innerHTML = `<tr><td colspan="4" class="muted">No inquiries yet.</td></tr>`; return; }
    tbody.innerHTML = items.slice(0,5).map(i=>`
      <tr><td>${esc(i.name)}</td><td>${esc(i.serviceType)}</td><td>${esc(i.budget)||'—'}</td><td>${statusBadge(i.status)}</td></tr>
    `).join('');
  }

  function renderBookingsTable(items){
    const tbody = document.getElementById('bookings-table');
    if (!items.length){ tbody.innerHTML = `<tr><td colspan="10" class="muted">No bookings yet.</td></tr>`; return; }
    tbody.innerHTML = '';
    items.forEach(b=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${esc(b.name)}</td>
        <td>${esc(b.phone)}</td>
        <td>${esc(b.service)}</td>
        <td>${fmtDate(b.date)}</td>
        <td>${esc(b.time)||'—'}</td>
        <td>${esc(b.guests)||'—'}</td>
        <td>${esc(b.location)||'—'}</td>
        <td style="max-width:200px;white-space:normal;">${esc(b.notes)||'—'}</td>
        <td class="status-cell"></td>
        <td><button class="btn btn-sm del-btn">Delete</button></td>
      `;
      tr.querySelector('.status-cell').appendChild(statusSelect(b.status, (val)=>{
        window.KK254DB.updateBooking(b.id, {status: val});
      }));
      tr.querySelector('.del-btn').addEventListener('click', ()=>{
        if (confirm('Delete this booking?')) window.KK254DB.deleteBooking(b.id);
      });
      tbody.appendChild(tr);
    });
  }

  function renderInquiriesTable(items){
    const tbody = document.getElementById('inquiries-table');
    if (!items.length){ tbody.innerHTML = `<tr><td colspan="9" class="muted">No inquiries yet.</td></tr>`; return; }
    tbody.innerHTML = '';
    items.forEach(i=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${esc(i.name)}</td>
        <td>${esc(i.phone)}</td>
        <td>${esc(i.serviceType)}</td>
        <td>${fmtDate(i.eventDate)}</td>
        <td>${esc(i.guests)||'—'}</td>
        <td>${esc(i.budget)||'—'}</td>
        <td style="max-width:240px;white-space:normal;">${esc(i.message)||'—'}</td>
        <td class="status-cell"></td>
        <td><button class="btn btn-sm del-btn">Delete</button></td>
      `;
      tr.querySelector('.status-cell').appendChild(statusSelect(i.status, (val)=>{
        window.KK254DB.updateInquiry(i.id, {status: val});
      }));
      tr.querySelector('.del-btn').addEventListener('click', ()=>{
        if (confirm('Delete this inquiry?')) window.KK254DB.deleteInquiry(i.id);
      });
      tbody.appendChild(tr);
    });
  }

  function renderGalleryManage(items){
    const el = document.getElementById('gallery-manage');
    if (!items.length){ el.innerHTML = '<div class="gallery-empty">No photos uploaded yet.</div>'; return; }
    el.innerHTML = '';
    items.forEach(item=>{
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.innerHTML = `
        <img src="${item.url}" alt="${esc(item.caption)}">
        ${item.caption ? `<div class="gallery-cap">${esc(item.caption)}</div>` : ''}
        <button class="btn btn-sm" style="position:absolute;top:8px;right:8px;background:rgba(11,12,15,.7);">Delete</button>
      `;
      div.querySelector('button').addEventListener('click', ()=>{
        if (confirm('Remove this photo from the gallery?')) window.KK254DB.deleteGalleryImage(item.id);
      });
      el.appendChild(div);
    });
  }

  /* ---------------- PHOTO UPLOAD ---------------- */
  document.getElementById('photo-upload-btn').addEventListener('click', function(){
    const fileInput = document.getElementById('photo-input');
    const caption = document.getElementById('photo-caption').value.trim();
    const statusEl = document.getElementById('photo-status');
    const file = fileInput.files[0];
    if (!file){ statusEl.textContent = 'Please choose a photo first.'; return; }

    statusEl.textContent = 'Uploading…';
    const reader = new FileReader();
    reader.onload = function(){
      window.KK254DB.addGalleryImage(reader.result, caption).then(()=>{
        statusEl.textContent = 'Photo added to the gallery.';
        fileInput.value = '';
        document.getElementById('photo-caption').value = '';
      }).catch(err=>{
        console.error(err);
        statusEl.textContent = 'Upload failed — please try again.';
      });
    };
    reader.onerror = function(){ statusEl.textContent = 'Could not read that file.'; };
    reader.readAsDataURL(file);
  });

})();
