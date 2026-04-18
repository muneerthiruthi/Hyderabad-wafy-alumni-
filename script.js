// Mock Data
const mockData = {
    jobs: [
        {
            id: 1,
            type: 'job',
            title: 'Senior Frontend Developer',
            date: '2023-10-25',
            description: 'Looking for an experienced React developer to lead our frontend team. Must have experience with Vite and Tailwind CSS. Join our fast-growing startup.',
            contact_name: 'Ahmad Raza',
            whatsapp_link: 'https://wa.me/1234567890',
            status: 'active'
        },
        {
            id: 2,
            type: 'job',
            title: 'Marketing Specialist',
            date: '2023-10-20',
            description: 'We need a creative marketing specialist to handle social media campaigns and brand partnerships.',
            contact_name: 'Sara Khan',
            whatsapp_link: 'https://wa.me/1234567891',
            status: 'closed'
        },
        {
            id: 3,
            type: 'job',
            title: 'UI/UX Designer',
            date: '2023-10-26',
            description: 'Seeking a talented designer to create intuitive and beautiful user interfaces for our mobile app.',
            contact_name: 'Zayed Ali',
            whatsapp_link: 'https://wa.me/1234567892',
            status: 'active'
        }
    ],
    academics: [
        {
            id: 4,
            type: 'academic',
            title: 'Fully Funded Masters Scholarship',
            date: '2023-11-15', // Deadline
            institution: 'Hyderabad Central University',
            description: 'Applications are open for fully funded masters programs in computer science and data analytics.',
            contact_name: 'Dr. Fatima',
            whatsapp_link: 'https://wa.me/1234567893',
            status: 'active'
        },
        {
            id: 5,
            type: 'academic',
            title: 'Research Assistant Position',
            date: '2023-10-01', // Deadline
            institution: 'Osmania University',
            description: 'Looking for a research assistant for a 6-month AI project. Stipend included.',
            contact_name: 'Prof. Usman',
            whatsapp_link: 'https://wa.me/1234567894',
            status: 'closed'
        }
    ],
    events: [] // Empty to test empty state
};

// Utilities
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

const createCardHTML = (item) => {
    const isClosed = item.status === 'closed';
    const cardClass = isClosed ? 'card muted' : 'card';
    const statusClass = isClosed ? 'status-closed' : 'status-active';
    const statusText = isClosed ? 'Closed' : 'Active';

    let metaHTML = '';
    if (item.type === 'job') {
        metaHTML = `
            <span><strong>Posted:</strong> ${formatDate(item.date)}</span>
            <span><strong>Contact:</strong> ${item.contact_name}</span>
        `;
    } else if (item.type === 'academic') {
        metaHTML = `
            <span><strong>Institution:</strong> ${item.institution}</span>
            <span><strong>Deadline:</strong> ${formatDate(item.date)}</span>
            <span><strong>Contact:</strong> ${item.contact_name}</span>
        `;
    } else if (item.type === 'event') {
        metaHTML = `
            <span><strong>Date:</strong> ${formatDate(item.date)}</span>
            <span><strong>Location:</strong> ${item.location}</span>
            <span><strong>Contact:</strong> ${item.contact_name}</span>
        `;
    }

    return `
        <div class="${cardClass}">
            <div class="card-header">
                <h3 class="card-title">${item.title}</h3>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </div>
            <div class="card-meta">
                ${metaHTML}
            </div>
            <p class="card-desc">${item.description}</p>
            <a href="${item.whatsapp_link}" target="_blank" rel="noopener noreferrer" class="cta-button connect-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
                Connect
            </a>
        </div>
    `;
};

const renderSection = (dataArray, gridId, emptyId) => {
    const grid = document.getElementById(gridId);
    const emptyState = document.getElementById(emptyId);

    if (!dataArray || dataArray.length === 0) {
        grid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    // Sort by date (latest first)
    const sortedData = [...dataArray].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Limit to max 6
    const limitedData = sortedData.slice(0, 6);

    let html = '';
    limitedData.forEach(item => {
        html += createCardHTML(item);
    });

    grid.innerHTML = html;
    grid.style.display = 'grid'; // Restore grid display if it was hidden
    emptyState.style.display = 'none';
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderSection(mockData.jobs, 'jobs-grid', 'jobs-empty');
    renderSection(mockData.academics, 'academics-grid', 'academics-empty');
    renderSection(mockData.events, 'events-grid', 'events-empty');
});
