const scholarships = [
  {
    id: 1,
    title: 'STEM Excellence Scholarship',
    provider: 'National Science Foundation',
    amount: 10000,
    category: 'STEM',
    deadline: '2026-08-15',
    description: 'Awarded to outstanding students pursuing degrees in Science, Technology, Engineering, or Mathematics with a minimum GPA of 3.5.',
    status: 'saved'
  },
  {
    id: 2,
    title: 'Future Leaders Grant',
    provider: 'Global Education Fund',
    amount: 5000,
    category: 'Merit-Based',
    deadline: '2026-09-01',
    description: 'For students who demonstrate exceptional leadership skills and community involvement.',
    status: 'saved'
  },
  {
    id: 3,
    title: 'Arts & Creativity Scholarship',
    provider: 'National Endowment for the Arts',
    amount: 7500,
    category: 'Arts',
    deadline: '2026-07-30',
    description: 'Supporting talented artists in visual arts, music, theater, and creative writing.',
    status: 'applied'
  },
  {
    id: 4,
    title: 'Community Impact Award',
    provider: 'Local Scholars Foundation',
    amount: 3000,
    category: 'Need-Based',
    deadline: '2026-10-01',
    description: 'Recognizing students who have made significant contributions to their local communities.',
    status: 'applied'
  },
  {
    id: 5,
    title: 'Tech Innovators Scholarship',
    provider: 'TechForward Inc.',
    amount: 15000,
    category: 'STEM',
    deadline: '2026-08-01',
    description: 'For students with innovative tech projects or startups. Includes mentorship opportunities.',
    status: 'shortlisted'
  },
  {
    id: 6,
    title: 'Sports Leadership Grant',
    provider: 'Athletic Scholars Program',
    amount: 4000,
    category: 'Sports',
    deadline: '2026-09-15',
    description: 'For student-athletes who excel both on the field and in the classroom.',
    status: 'saved'
  },
  {
    id: 7,
    title: 'Diversity in Business Scholarship',
    provider: 'Corporate Futures Fund',
    amount: 8000,
    category: 'Merit-Based',
    deadline: '2026-11-01',
    description: 'Promoting diversity in business education and leadership.',
    status: 'saved'
  },
  {
    id: 8,
    title: 'Environmental Studies Grant',
    provider: 'Green Earth Foundation',
    amount: 6000,
    category: 'STEM',
    deadline: '2026-08-30',
    description: 'For students pursuing degrees in environmental science, sustainability, or related fields.',
    status: 'applied'
  },
  {
    id: 9,
    title: 'Medical Scholarship Program',
    provider: 'Healthcare Future Fund',
    amount: 12000,
    category: 'STEM',
    deadline: '2026-07-20',
    description: 'Supporting future doctors, nurses, and healthcare professionals.',
    status: 'shortlisted'
  },
  {
    id: 10,
    title: 'Creative Writing Prize',
    provider: 'Literary Arts Council',
    amount: 2500,
    category: 'Arts',
    deadline: '2026-12-01',
    description: 'Annual competition for exceptional creative writing portfolios.',
    status: 'saved'
  }
];

const notifications = [
  {
    id: 1,
    title: 'Deadline Approaching',
    message: 'STEM Excellence Scholarship deadline is in 7 days. Submit your application now!',
    time: '2 hours ago',
    unread: true,
    icon: '&#9200;'
  },
  {
    id: 2,
    title: 'Application Received',
    message: 'Your application for Future Leaders Grant has been received successfully.',
    time: '1 day ago',
    unread: true,
    icon: '&#9989;'
  },
  {
    id: 3,
    title: 'New Scholarship Available',
    message: 'Tech Innovators Scholarship is now accepting applications. Check it out!',
    time: '2 days ago',
    unread: false,
    icon: '&#9733;'
  },
  {
    id: 4,
    title: 'Profile Update Reminder',
    message: 'Complete your profile to increase your chances of getting matched with scholarships.',
    time: '3 days ago',
    unread: false,
    icon: '&#9888;'
  },
  {
    id: 5,
    title: 'Shortlisted',
    message: 'Congratulations! You have been shortlisted for the Arts & Creativity Scholarship.',
    time: '1 week ago',
    unread: false,
    icon: '&#127881;'
  }
];

function navigate(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  switch (screenId) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'discover':
      renderDiscover(scholarships);
      break;
    case 'myscholarships':
      renderMyScholarships('saved');
      break;
    case 'notifications':
      renderNotifications();
      break;
  }
}

function handleSignIn(e) {
  e.preventDefault();
  navigate('dashboard');
}

function handleSignUp(e) {
  e.preventDefault();
  navigate('dashboard');
}

function handleLogout() {
  navigate('landing');
}

function renderDashboard() {
  const activeCount = scholarships.filter(s => s.status === 'saved').length;
  const appliedCount = scholarships.filter(s => s.status === 'applied').length;
  const shortlistedCount = scholarships.filter(s => s.status === 'shortlisted').length;
  const deadlineSoon = scholarships.filter(s => {
    const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return daysLeft > 0 && daysLeft <= 30;
  }).length;

  const statCards = document.querySelectorAll('.stat-card');
  if (statCards.length >= 4) {
    statCards[0].querySelector('.stat-value').textContent = scholarships.length;
    statCards[1].querySelector('.stat-value').textContent = activeCount;
    statCards[2].querySelector('.stat-value').textContent = appliedCount;
    statCards[3].querySelector('.stat-value').textContent = deadlineSoon;
  }

  const recommended = scholarships.filter(s => s.status === 'saved').slice(0, 3);
  const deadlines = scholarships.filter(s => {
    const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return daysLeft > 0;
  }).sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 3);

  renderScholarshipList('recommended-list', recommended);
  renderScholarshipList('deadline-list', deadlines);
}

function renderScholarshipList(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(s => createScholarshipCard(s)).join('');
}

function createScholarshipCard(s) {
  const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const deadlineText = daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed';

  return `
    <div class="scholarship-card" onclick="showScholarshipDetail(${s.id})">
      <h3>${s.title}</h3>
      <div class="meta">
        <span>${s.provider}</span>
        <span>${s.category}</span>
      </div>
      <div class="amount">$${s.amount.toLocaleString()}</div>
      <div class="deadline">${deadlineText}</div>
    </div>
  `;
}

function renderDiscover(items) {
  const grid = document.getElementById('discover-grid');
  grid.innerHTML = items.map(s => createScholarshipCard(s)).join('');
}

function filterScholarships() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const category = document.getElementById('filter-category').value;
  const amount = document.getElementById('filter-amount').value;

  let filtered = scholarships.filter(s => {
    const matchesQuery = s.title.toLowerCase().includes(query) ||
                         s.provider.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || s.category === category;
    let matchesAmount = true;
    if (amount === 'lt1000') matchesAmount = s.amount < 1000;
    else if (amount === '1k-5k') matchesAmount = s.amount >= 1000 && s.amount <= 5000;
    else if (amount === '5k-10k') matchesAmount = s.amount > 5000 && s.amount <= 10000;
    else if (amount === 'gt10k') matchesAmount = s.amount > 10000;

    return matchesQuery && matchesCategory && matchesAmount;
  });

  renderDiscover(filtered);
}

function switchScholarshipTab(tab) {
  document.querySelectorAll('.my-scholarships-tabs .tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  renderMyScholarships(tab);
}

function renderMyScholarships(tab) {
  const filtered = scholarships.filter(s => s.status === tab);
  const grid = document.getElementById('my-scholarships-grid');
  grid.innerHTML = filtered.map(s => createScholarshipCard(s)).join('');
}

function renderNotifications() {
  const list = document.getElementById('notifications-list');
  list.innerHTML = notifications.map(n => `
    <div class="notification-item ${n.unread ? 'unread' : ''}">
      <div class="notification-icon">${n.icon}</div>
      <div class="notification-content">
        <h4>${n.title}</h4>
        <p>${n.message}</p>
      </div>
      <div class="notification-time">${n.time}</div>
    </div>
  `).join('');
}

function showScholarshipDetail(id) {
  const s = scholarships.find(s => s.id === id);
  if (!s) return;

  const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const deadlineText = daysLeft > 0 ? `${daysLeft} days remaining` : 'Deadline passed';

  document.getElementById('modal-title').textContent = s.title;
  document.getElementById('modal-body').innerHTML = `
    <p style="color: var(--text-light); margin-bottom: 16px;">${s.description}</p>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
      <div style="padding: 12px; background: var(--bg); border-radius: 8px;">
        <div style="font-size: 12px; color: var(--text-muted);">Provider</div>
        <div style="font-weight: 600;">${s.provider}</div>
      </div>
      <div style="padding: 12px; background: var(--bg); border-radius: 8px;">
        <div style="font-size: 12px; color: var(--text-muted);">Amount</div>
        <div style="font-weight: 700; color: var(--accent);">$${s.amount.toLocaleString()}</div>
      </div>
      <div style="padding: 12px; background: var(--bg); border-radius: 8px;">
        <div style="font-size: 12px; color: var(--text-muted);">Category</div>
        <div style="font-weight: 600;">${s.category}</div>
      </div>
      <div style="padding: 12px; background: var(--bg); border-radius: 8px;">
        <div style="font-size: 12px; color: var(--text-muted);">Deadline</div>
        <div style="font-weight: 600; color: var(--danger);">${s.deadline} (${deadlineText})</div>
      </div>
    </div>
    <button class="btn btn-primary btn-full" onclick="closeModal()">Apply Now</button>
  `;
  document.getElementById('scholarship-modal').classList.add('active');
}

function closeModal() {
  document.getElementById('scholarship-modal').classList.remove('active');
}

window.onclick = function(e) {
  const modal = document.getElementById('scholarship-modal');
  if (e.target === modal) {
    closeModal();
  }
};

document.addEventListener('DOMContentLoaded', function() {
  renderDashboard();
});
