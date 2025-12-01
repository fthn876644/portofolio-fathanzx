// Navigasi sidebar
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class dari semua link
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class ke link yang diklik
        this.classList.add('active');
        
        // Sembunyikan semua section
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Tampilkan section yang sesuai
        const targetId = this.getAttribute('href').substring(1);
        document.getElementById(targetId).classList.add('active');
    });
});