// shared-sidebar.js - Universal sidebar component
console.log('✅ Sidebar script loaded!');
document.addEventListener('DOMContentLoaded', () => {
    // Only add sidebar if it doesn't already exist (to avoid duplicates)
    if (!document.querySelector('.sidebar')) {
        // Create sidebar HTML
        const sidebarHTML = `
            <div class="sidebar" id="sidebar">
                <div class="sidebar-header">
                    <a href="index.html" class="logo-link">
                        <img src="logo.png" alt="Logo" class="sidebar-logo">
                    </a>
                    <button class="toggle-btn">
                        <i class="fas fa-bars"></i>
                    </button>
                    <button class="toggle-btn-collapsed">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
                <nav class="sidebar-nav">
                    <div class="nav-item">
                        <div class="nav-link">
                            <i class="fas fa-users"></i>
                            <span>Members</span>
                            <i class="fas fa-chevron-down arrow"></i>
                        </div>
                        <div class="dropdown-content">
                            <a href="add-member.html">Add Member</a>
                            <a href="view-members.html">View Members</a>
                        </div>
                    </div>
                    <div class="nav-item">
                        <div class="nav-link">
                            <i class="fas fa-star"></i>
                            <span>Points</span>
                            <i class="fas fa-chevron-down arrow"></i>
                        </div>
                        <div class="dropdown-content">
                            <a href="view-points.html">View Points</a>
                            <a href="points-history.html">History</a>
                        </div>
                    </div>
                    <div class="nav-item">
                        <div class="nav-link">
                            <i class="fas fa-clock"></i>
                            <span>Minutes Tracker</span>
                            <i class="fas fa-chevron-down arrow"></i>
                        </div>
                        <div class="dropdown-content">
                            <a href="minutes-track.html">Track Time</a>
                            <a href="minutes-view.html">View Log</a>
                            <a href="minutes-reports.html">Reports</a>
                        </div>
                    </div>
                    <div class="nav-item">
                        <div class="nav-link">
                            <i class="fas fa-user-check"></i>
                            <span>Attendance</span>
                            <i class="fas fa-chevron-down arrow"></i>
                        </div>
                        <div class="dropdown-content">
                            <a href="attendance_records.html">Attendance log</a>
                            <a href="point_tracker.html">Point tracker</a>
                        </div>
                    </div>
                </nav>
            </div>
        `;

        // Insert sidebar at the beginning of body
        document.body.insertAdjacentHTML('afterbegin', sidebarHTML);

        // Add content wrapper class to main content
        const mainContent = document.querySelector('main') || document.querySelector('.content');
        if (mainContent && !mainContent.classList.contains('content')) {
            mainContent.classList.add('content');
        }
        initializeSidebar();
    }

    // Initialize sidebar functionality
    
});

function initializeSidebar() {
    // Get all nav items
    const navItems = document.querySelectorAll('.nav-item');
    const toggleBtn = document.querySelector('.toggle-btn');
    const toggleBtnCollapsed = document.querySelector('.toggle-btn-collapsed');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
   
    // Handle dropdown toggles
    navItems.forEach(item => {
        const navLink = item.querySelector('.nav-link');
        navLink.addEventListener('click', () => {
            // Don't allow dropdowns in collapsed mode
            if (sidebar.classList.contains('collapsed')) {
                return;
            }
            
            // Close other dropdowns
            navItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
           
            // Toggle current dropdown
            item.classList.toggle('active');
        });
    });
   
    // Handle sidebar toggle
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });
    }
    
    // Handle collapsed sidebar toggle
    if (toggleBtnCollapsed) {
        toggleBtnCollapsed.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });
    }
   
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item')) {
            navItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });

    // Highlight current page in navigation
    highlightCurrentPage();
}

function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.dropdown-content a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}