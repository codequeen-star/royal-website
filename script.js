/* Girls Hostel — Frontend + PHP API integration */

const API = {
  signup: 'api/auth/signup.php',
  login: 'api/auth/login.php',
  logout: 'api/auth/logout.php',
  session: 'api/auth/session.php',
  bookingCreate: 'api/bookings/create.php',
  bookingList: 'api/bookings/list.php',
  contact: 'api/contact/submit.php',
  medical: 'api/medical/submit.php',
};

let currentUser = null;
let bookingModal = null;

// ================= API HELPERS =================
async function apiPost(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  return res.json();
}

async function apiGet(url) {
  const res = await fetch(url, { credentials: 'include' });
  return res.json();
}

// ================= MESSAGES =================
function showMsg(text, type) {
  const msgBox = document.getElementById('topMsg');
  if (!msgBox) return;
  msgBox.innerText = text;
  msgBox.style.display = 'block';
  msgBox.style.backgroundColor = type === 'success' ? '#16a34a' : '#dc2626';
  setTimeout(() => { msgBox.style.display = 'none'; }, 3000);
}

function bookingMsg(text, type) {
  const msg = document.getElementById('bookingMsg');
  if (!msg) return;
  msg.style.display = 'block';
  msg.innerText = text;
  msg.className = type === 'success' ? 'booking-msg booking-success' : 'booking-msg booking-error';
  setTimeout(() => { msg.style.display = 'none'; }, 2500);
}

// ================= AUTH =================
async function checkSession() {
  try {
    const data = await apiGet(API.session);
    if (data.loggedIn && data.user) {
      currentUser = data.user;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', data.user.name);
      localStorage.setItem('userData', JSON.stringify(data.user));
      updateNavbar(true, data.user.name);
      return true;
    }
  } catch (e) {
    console.warn('Session check failed — run via XAMPP/Apache with PHP', e);
  }
  currentUser = null;
  localStorage.removeItem('isLoggedIn');
  updateNavbar(false);
  return false;
}

function updateNavbar(loggedIn, userName) {
  const loginNav = document.getElementById('loginNav');
  const signupNav = document.getElementById('signupNav');
  const profileNav = document.getElementById('profileNav');
  if (!loginNav) return;

  if (loggedIn) {
    loginNav.style.display = 'none';
    if (signupNav) signupNav.style.display = 'none';
    if (profileNav) profileNav.style.display = 'block';
    const navUserName = document.getElementById('navUserName');
    if (navUserName && userName) navUserName.innerText = userName;
  } else {
    loginNav.style.display = 'block';
    if (signupNav) signupNav.style.display = 'block';
    if (profileNav) profileNav.style.display = 'none';
  }
}

async function logout() {
  try {
    await apiPost(API.logout, {});
  } catch (e) { /* offline */ }
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('user');
  localStorage.removeItem('userData');
  window.location.href = 'login.html';
}

function isLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

// ================= LOCATION SEARCH (HOME) =================
function initHomeSearch() {
  const searchBtn = document.getElementById('searchBtn');
  if (!searchBtn) return;

  const checkinEl = document.getElementById('checkin');
  const checkoutEl = document.getElementById('checkout');
  const today = new Date().toISOString().split('T')[0];

  if (checkinEl) {
    checkinEl.setAttribute('min', today);
    checkinEl.addEventListener('change', function () {
      if (checkoutEl) checkoutEl.setAttribute('min', this.value);
    });
  }
  if (checkoutEl) checkoutEl.setAttribute('min', today);

  searchBtn.addEventListener('click', function (e) {
    e.preventDefault();

    const checkin = checkinEl?.value || '';
    const checkout = checkoutEl?.value || '';
    const guests = document.getElementById('guests')?.value || '';
    const rooms = document.getElementById('rooms')?.value || '';
    let location = document.getElementById('location')?.value.trim().toLowerCase() || 'all';
    location = location.replace(/\s+/g, '-');

    if (checkinEl && !checkin) { alert('Please select Check-in date'); return; }
    if (checkoutEl && !checkout) { alert('Please select Check-out date'); return; }
    if (checkin && checkout && checkout <= checkin) {
      alert('Check-out date must be after Check-in');
      return;
    }
    if (document.getElementById('guests') && guests === '') {
      alert('Please select Guests');
      return;
    }
    if (document.getElementById('rooms') && rooms === '') {
      alert('Please select Rooms');
      return;
    }

    const params = new URLSearchParams();
    params.set('location', location || 'all');
    if (checkin) params.set('checkin', checkin);
    if (checkout) params.set('checkout', checkout);
    if (guests) params.set('guests', guests);
    if (rooms) params.set('rooms', rooms);

    sessionStorage.setItem('searchParams', JSON.stringify({
      location, checkin, checkout, guests, rooms,
    }));

    window.location.href = 'rooms.html?' + params.toString();
  });
}

// ================= ROOM LOCATION FILTER =================
function initRoomFilter() {
  const params = new URLSearchParams(window.location.search);
  let selectedLocation = params.get('location');
  const rooms = document.querySelectorAll('.room-card');
  const filterBar = document.getElementById('filterBar');
  const filterLabel = document.getElementById('filterLabel');
  const noRoomsMsg = document.getElementById('noRoomsMsg');
  const roomSection = document.querySelector('.room-detail-section');

  if (selectedLocation) {
    selectedLocation = selectedLocation.toLowerCase().trim().replace(/\s+/g, '-');
  }

  let visibleCount = 0;

  rooms.forEach((room) => {
    const roomLocation = (room.getAttribute('data-location') || '').toLowerCase().trim();

    if (!selectedLocation || selectedLocation === 'all') {
      room.style.display = 'block';
      visibleCount++;
      return;
    }

    if (roomLocation === selectedLocation) {
      room.style.display = 'block';
      visibleCount++;
    } else {
      room.style.display = 'none';
    }
  });

  if (selectedLocation && selectedLocation !== 'all' && filterBar) {
    filterBar.classList.add('visible');
    const label = selectedLocation.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    if (filterLabel) {
      filterLabel.innerHTML = `<strong>Showing rooms in:</strong> ${label} &nbsp;·&nbsp; ${visibleCount} room(s) found`;
    }
  }

  if (noRoomsMsg) {
    if (visibleCount === 0) {
      noRoomsMsg.classList.add('visible');
      if (roomSection) roomSection.style.display = 'none';
    } else {
      noRoomsMsg.classList.remove('visible');
    }
  }

  const clearFilter = document.getElementById('clearFilter');
  if (clearFilter) {
    clearFilter.addEventListener('click', () => {
      window.location.href = 'rooms.html';
    });
  }
}

// ================= EXTRACT ROOM FROM CARD =================
function getRoomFromCard(card) {
  if (!card) return null;
  const h2 = card.querySelector('h2');
  const h5 = card.querySelector('h5');
  const img = card.querySelector('img');
  const p = card.querySelector('.room-info p') || card.querySelector('p');
  return {
    name: h2?.innerText || 'Room',
    price: h5?.innerText || '',
    img: img?.src || '',
    desc: p?.innerText || '',
    location: card.getAttribute('data-location') || '',
  };
}

function updateBookingModalPreview(room) {
  const preview = document.getElementById('selectedRoomPreview');
  if (!preview) return;
  if (!room) {
    preview.style.display = 'none';
    return;
  }
  preview.style.display = 'block';
  preview.innerHTML = `
    <h6>${room.name}</h6>
    <small>${room.price}</small>
  `;
}

// ================= BOOK NOW BUTTONS =================
function initBookNowButtons() {
  const modalEl = document.getElementById('bookingModal');
  if (modalEl && typeof bootstrap !== 'undefined') {
    bookingModal = new bootstrap.Modal(modalEl);
  }

  document.querySelectorAll('.book-now-btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();

      if (!isLoggedIn()) {
        alert('Please login first to book a room!');
        window.location.href = 'login.html';
        return;
      }

      const card = this.closest('.room-card');
      const room = getRoomFromCard(card);
      if (room) {
        localStorage.setItem('selectedRoom', JSON.stringify(room));
        updateBookingModalPreview(room);
      }

      prefillBookingForm();
      if (bookingModal) bookingModal.show();
    });
  });

  document.querySelectorAll('[data-bs-target="#bookingModal"]').forEach((btn) => {
    if (btn.classList.contains('book-now-btn')) return;
    btn.addEventListener('click', () => {
      updateBookingModalPreview(null);
      prefillBookingForm();
    });
  });
}

function prefillBookingForm() {
  const user = currentUser || JSON.parse(localStorage.getItem('userData') || 'null');
  const search = JSON.parse(sessionStorage.getItem('searchParams') || 'null');

  if (user) {
    const n = document.getElementById('bName');
    const e = document.getElementById('bEmail');
    const p = document.getElementById('bPhone');
    if (n && !n.value) n.value = user.name || '';
    if (e && !e.value) e.value = user.email || '';
    if (p && !p.value) p.value = user.phone || '';
  }
  if (search) {
    const ci = document.getElementById('bCheckin');
    const co = document.getElementById('bCheckout');
    if (ci && search.checkin) ci.value = search.checkin;
    if (co && search.checkout) co.value = search.checkout;
  }

  const today = new Date().toISOString().split('T')[0];
  const bCheckin = document.getElementById('bCheckin');
  const bCheckout = document.getElementById('bCheckout');
  if (bCheckin) {
    bCheckin.setAttribute('min', today);
    bCheckin.addEventListener('change', function () {
      if (bCheckout) bCheckout.setAttribute('min', this.value);
    }, { once: true });
  }
}

// ================= POPUP BOOKING FORM =================
function initPopupBooking() {
  const popupForm = document.getElementById('popupBookingForm');
  if (!popupForm) return;

  popupForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('bName')?.value.trim();
    const phone = document.getElementById('bPhone')?.value.trim();
    const email = document.getElementById('bEmail')?.value.trim();
    const checkin = document.getElementById('bCheckin')?.value;
    const checkout = document.getElementById('bCheckout')?.value;

    if (!name || !phone || !email || !checkin || !checkout) {
      bookingMsg('Please fill all fields', 'error');
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(name)) {
      bookingMsg('Name should contain only letters', 'error');
      return;
    }
    if (!/^[0-9]{11}$/.test(phone)) {
      bookingMsg('Phone number must be 11 digits', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      bookingMsg('Invalid email format', 'error');
      return;
    }
    if (checkin >= checkout) {
      bookingMsg('Check-out must be after check-in', 'error');
      return;
    }
    if (!isLoggedIn()) {
      bookingMsg('Please login first', 'error');
      setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      return;
    }

    const room = JSON.parse(localStorage.getItem('selectedRoom') || 'null');
    const search = JSON.parse(sessionStorage.getItem('searchParams') || 'null');

    const payload = {
      name,
      phone,
      email,
      checkin,
      checkout,
      room_title: room?.name || 'Hostel Room',
      room_price: room?.price || 'N/A',
      room_image: room?.img || '',
      location: room?.location || search?.location || '',
      guests: parseInt(String(search?.guests || '1'), 10) || 1,
      rooms_count: parseInt(String(search?.rooms || '1'), 10) || 1,
    };

    try {
      const result = await apiPost(API.bookingCreate, payload);
      if (!result.success) {
        bookingMsg(result.message || 'Booking failed', 'error');
        return;
      }
      bookingMsg('Booking confirmed successfully!', 'success');
      popupForm.reset();
      localStorage.removeItem('selectedRoom');
      setTimeout(() => {
        if (bookingModal) bookingModal.hide();
        window.location.href = 'booking.html';
      }, 1800);
    } catch (err) {
      bookingMsg('Server error. Start XAMPP Apache + MySQL and import database.', 'error');
    }
  });
}

// ================= SIGNUP =================
function initSignup() {
  const signupForm = document.getElementById('signupForm');
  if (!signupForm) return;

  signupForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (!name || !email || !phone || !password || !confirm) {
      showMsg('Please fill all fields', 'error');
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(name)) { showMsg('Name should contain only letters', 'error'); return; }
    if (!/^[0-9]{11}$/.test(phone)) { showMsg('Phone number must be 11 digits', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showMsg('Invalid email format', 'error'); return; }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)) {
      showMsg('Password must contain uppercase, lowercase, number & symbol', 'error');
      return;
    }
    if (password !== confirm) { showMsg('Passwords do not match', 'error'); return; }

    try {
      const result = await apiPost(API.signup, { name, email, phone, password, confirm });
      if (!result.success) {
        showMsg(result.message || 'Signup failed', 'error');
        return;
      }
      showMsg('Signup successful!', 'success');
      setTimeout(() => { window.location.href = 'login.html'; }, 1500);
    } catch (err) {
      showMsg('Cannot reach server. Use XAMPP with PHP enabled.', 'error');
    }
  });
}

// ================= LOGIN =================
function initLogin() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;

    if (!email || !pass) { showMsg('Please fill all fields', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showMsg('Enter valid email', 'error'); return; }

    try {
      const result = await apiPost(API.login, { email, password: pass });
      if (!result.success) {
        showMsg(result.message || 'Login failed', 'error');
        return;
      }
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', result.user.name);
      localStorage.setItem('userData', JSON.stringify(result.user));
      currentUser = result.user;
      showMsg('Login successful!', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    } catch (err) {
      showMsg('Cannot reach server. Use XAMPP with PHP enabled.', 'error');
    }
  });
}

// ================= CONTACT =================
function initContact() {
  const contactForm = document.querySelector('#contact form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]')?.value.trim();
    const email = contactForm.querySelector('input[type="email"]')?.value.trim();
    const message = contactForm.querySelector('textarea')?.value.trim();

    if (!name || !email || !message) { alert('Please fill all fields'); return; }

    try {
      const result = await apiPost(API.contact, { name, email, message });
      alert(result.message || (result.success ? 'Message sent!' : 'Failed'));
      if (result.success) contactForm.reset();
    } catch (err) {
      alert('Server error. Run project via Apache (XAMPP).');
    }
  });
}

// ================= MEDICAL =================
function initMedical() {
  const medicalForm = document.getElementById('medicalForm');
  if (!medicalForm) return;

  medicalForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = document.getElementById('mName')?.value.trim();
    const phone = document.getElementById('mPhone')?.value.trim();
    const problem = document.getElementById('mProblem')?.value.trim();
    const msg = document.getElementById('medicalMsg');

    const showMedicalMsg = (text, type) => {
      if (!msg) return;
      msg.style.display = 'block';
      msg.className = type === 'success' ? 'booking-msg booking-success' : 'booking-msg booking-error';
      msg.innerText = text;
      setTimeout(() => { msg.style.display = 'none'; }, 2000);
    };

    if (!name || !phone || !problem) { showMedicalMsg('Please fill all fields', 'error'); return; }
    if (!/^[A-Za-z\s]+$/.test(name)) { showMedicalMsg('Name should contain only letters', 'error'); return; }
    if (!/^[0-9]{11}$/.test(phone)) { showMedicalMsg('Phone number must be 11 digits', 'error'); return; }
    if (problem.length < 10) { showMedicalMsg('Problem must be at least 10 characters', 'error'); return; }

    try {
      const result = await apiPost(API.medical, { name, phone, problem });
      showMedicalMsg(result.message || 'Done', result.success ? 'success' : 'error');
      if (result.success) {
        medicalForm.reset();
        setTimeout(() => {
          const modal = document.getElementById('medicalModal');
          if (modal) bootstrap.Modal.getInstance(modal)?.hide();
        }, 2000);
      }
    } catch (err) {
      showMedicalMsg('Server error. Use XAMPP.', 'error');
    }
  });
}

// ================= VIEW HOSTEL / ROOMS =================
function initViewButtons() {
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', function () {
      const card = this.closest('.card');
      const hostelName = card?.querySelector('h5')?.innerText;
      if (hostelName) localStorage.setItem('selectedHostel', hostelName);
      window.location.href = 'rooms.html';
    });
  });

  document.querySelectorAll('.view-btn-home').forEach((btn) => {
    btn.addEventListener('click', function () {
      localStorage.removeItem('selectedHostel');
      window.location.href = 'rooms.html';
    });
  });

  document.querySelectorAll('.hostel-card a[href="rooms.html"]').forEach((link) => {
    link.addEventListener('click', function (e) {
      const card = this.closest('.hostel-card');
      const locText = card?.querySelector('p')?.innerText?.toLowerCase() || '';
      const locMap = {
        'gc university': 'near-gc-university',
        'd ground': 'd-ground',
        'madina town': 'madina-town',
        'jinnah colony': 'jinnah-colony',
        'peoples colony': 'peoples-colony',
        'satiana road': 'satiana-road',
        'kohinoor city': 'kohinoor-city',
        'susan road': 'susan-road',
        'gulberg': 'gulberg',
        'sargodha road': 'sargodha-road',
        'eden valley': 'eden-valley',
        'millat road': 'millat-road',
        'abdullahpur': 'abdullahpur',
      };
      for (const [key, slug] of Object.entries(locMap)) {
        if (locText.includes(key)) {
          e.preventDefault();
          window.location.href = 'rooms.html?location=' + slug;
          return;
        }
      }
    });
  });
}

function initHostelHighlight() {
  const selectedHostel = localStorage.getItem('selectedHostel');
  if (!selectedHostel) return;

  document.querySelectorAll('.room-card').forEach((card) => {
    const title = card.querySelector('h2')?.innerText || '';
    if (title.toLowerCase().includes(selectedHostel.toLowerCase().split(' ')[0])) {
      card.style.border = '3px solid #facc15';
      card.style.boxShadow = '0 0 20px rgba(250,204,21,0.7)';
      setTimeout(() => {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        localStorage.removeItem('selectedHostel');
      }, 300);
    }
  });
}

// ================= PASSWORD TOGGLE =================
function initPasswordToggles() {
  const toggleLogin = document.getElementById('togglePassword');
  const loginPass = document.getElementById('loginPassword');
  if (toggleLogin && loginPass) {
    toggleLogin.addEventListener('click', function () {
      loginPass.type = loginPass.type === 'password' ? 'text' : 'password';
      this.innerHTML = loginPass.type === 'text' ? '<i class="bi bi-eye-fill"></i>' : '<i class="bi bi-eye-slash-fill"></i>';
    });
  }

  const t1 = document.getElementById('togglePassword');
  const p1 = document.getElementById('signupPassword');
  if (t1 && p1 && p1.id === 'signupPassword') {
    t1.addEventListener('click', function () {
      p1.type = p1.type === 'password' ? 'text' : 'password';
    });
  }

  const t2 = document.getElementById('togglePassword2');
  const p2 = document.getElementById('signupConfirm');
  if (t2 && p2) {
    t2.addEventListener('click', function () {
      p2.type = p2.type === 'password' ? 'text' : 'password';
    });
  }
}

function toggleAbout() {
  const text = document.getElementById('moreAbout');
  if (text) text.style.display = text.style.display === 'block' ? 'none' : 'block';
}

// ================= BOOKINGS PAGE =================
async function loadBookingsPage() {
  const list = document.getElementById('bookingList');
  if (!list) return;

  if (!isLoggedIn()) {
    list.innerHTML = `
      <div class="col-lg-6 mx-auto">
        <div class="no-booking text-center p-5">
          <h3>Please Login</h3>
          <p>Login to view your bookings stored in the database.</p>
          <a href="login.html" class="btn btn-primary mt-3">Login</a>
        </div>
      </div>`;
    return;
  }

  try {
    const data = await apiGet(API.bookingList);
    if (!data.success || !data.bookings?.length) {
      list.innerHTML = `
        <div class="col-lg-6 mx-auto">
          <div class="no-booking text-center p-5">
            <h3>No Bookings Yet</h3>
            <p>You have not booked any room yet.</p>
            <a href="rooms.html" class="btn btn-primary mt-3">Browse Rooms</a>
          </div>
        </div>`;
      return;
    }

    list.innerHTML = data.bookings.map((b) => `
      <div class="col-lg-6">
        <div class="booking-card">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <h4>${escapeHtml(b.room_title)}</h4>
            <span class="status-badge">${escapeHtml(b.status)}</span>
          </div>
          ${b.room_image ? `<img src="${escapeHtml(b.room_image)}" class="img-fluid rounded mb-3" style="max-height:160px;object-fit:cover;width:100%;" alt="">` : ''}
          <p><span>Price:</span> ${escapeHtml(b.room_price)}</p>
          <p><span>Name:</span> ${escapeHtml(b.guest_name)}</p>
          <p><span>Email:</span> ${escapeHtml(b.guest_email)}</p>
          <p><span>Phone:</span> ${escapeHtml(b.guest_phone)}</p>
          <p><span>Check In:</span> ${escapeHtml(b.check_in)}</p>
          <p><span>Check Out:</span> ${escapeHtml(b.check_out)}</p>
          <p class="text-muted small mb-0">Booked on ${escapeHtml(b.created_at)}</p>
        </div>
      </div>
    `).join('');
  } catch (e) {
    list.innerHTML = `<div class="col-12 text-center text-danger">Could not load bookings. Run via XAMPP Apache + import database.</div>`;
  }
}

async function loadProfilePage() {
  const pName = document.getElementById('pName');
  if (!pName) return;

  await checkSession();
  const user = currentUser || JSON.parse(localStorage.getItem('userData') || 'null');
  if (user) {
    pName.innerText = user.name;
    document.getElementById('pEmail').innerText = user.email;
    document.getElementById('pPhone').innerText = user.phone;
  } else {
    window.location.href = 'login.html';
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', async function () {
  await checkSession();
  initHomeSearch();
  initRoomFilter();
  initBookNowButtons();
  initPopupBooking();
  initSignup();
  initLogin();
  initContact();
  initMedical();
  initViewButtons();
  initHostelHighlight();
  initPasswordToggles();
  loadBookingsPage();
  loadProfilePage();
});

window.logout = logout;
window.toggleAbout = toggleAbout;
