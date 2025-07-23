document.addEventListener('DOMContentLoaded', () => {
    // Get all nav items
    const navItems = document.querySelectorAll('.nav-item');
    const toggleBtn = document.querySelector('.toggle-btn');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
    
    // Handle dropdown toggles
    navItems.forEach(item => {
        const navLink = item.querySelector('.nav-link');
        navLink.addEventListener('click', () => {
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
    
    // Handle sidebar toggle for mobile
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        content.classList.toggle('shifted');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item')) {
            navItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
}); 