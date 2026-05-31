document.addEventListener("DOMContentLoaded", () => {
    // Theme toggle logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('portfolio-theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('portfolio-theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    try {
        // Use data from data.js
        populatePortfolio(portfolioData);
        
        // Hide loader and show content
        document.getElementById('loader').style.display = 'none';
        document.querySelector('.content-wrapper').style.display = 'block';
        
        // Add a slight animation to elements coming in
        document.querySelectorAll('.section').forEach((el, index) => {
            el.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
        });
    } catch (error) {
        console.error("Error loading portfolio data:", error);
        document.getElementById('loader').innerHTML = '<p>Error loading content. Please ensure data.js is correct.</p>';
    }
});

function populatePortfolio(data) {
    // 1. Personal Info
    document.getElementById('hero-name').textContent = data.personal.name;
    document.getElementById('hero-title').textContent = data.personal.title;
    document.getElementById('hero-about').textContent = data.personal.about;
    document.getElementById('hero-photo').src = data.personal.photoUrl;
    
    // 2. Contact & Socials
    const socialsHTML = `
        <a href="${data.contact.linkedin}" target="_blank" class="social-link" title="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
        <a href="${data.contact.github}" target="_blank" class="social-link" title="GitHub"><i class="fa-brands fa-github"></i></a>
    `;
    document.getElementById('hero-socials').innerHTML = socialsHTML;
    document.getElementById('footer-socials').innerHTML = socialsHTML;
    document.getElementById('footer-email').href = `mailto:${data.contact.email}`;
    
    // 3. Skills
    const skillsContainer = document.getElementById('skills-container');
    data.skills.forEach(skillGroup => {
        const tags = skillGroup.items.map(item => `<span class="skill-tag">${item}</span>`).join('');
        skillsContainer.innerHTML += `
            <div class="skill-card">
                <h3>${skillGroup.category}</h3>
                <div class="skill-tags">
                    ${tags}
                </div>
            </div>
        `;
    });
    
    // 4. Experience
    const expContainer = document.getElementById('experience-container');
    data.experience.forEach(job => {
        expContainer.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <span class="timeline-date">${job.duration}</span>
                <div class="timeline-content">
                    <h3>${job.role}</h3>
                    <h4>${job.company}</h4>
                    <p>${job.description}</p>
                </div>
            </div>
        `;
    });
    
    // 5. Education
    const eduContainer = document.getElementById('education-container');
    data.education.forEach(edu => {
        eduContainer.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <span class="timeline-date">${edu.duration}</span>
                <div class="timeline-content">
                    <h3>${edu.degree}</h3>
                    <h4>${edu.institution}</h4>
                </div>
            </div>
        `;
    });
    
    // 6. Certifications
    const certContainer = document.getElementById('certifications-container');
    data.certifications.forEach(cert => {
        certContainer.innerHTML += `
            <div class="cert-card">
                <h3>${cert.title}</h3>
                <div class="cert-meta">
                    <span><i class="fa-solid fa-building-columns"></i> ${cert.issuer}</span>
                    <span><i class="fa-solid fa-calendar-alt"></i> ${cert.date}</span>
                </div>
            </div>
        `;
    });
    
    // 7. Projects
    const projectsContainer = document.getElementById('projects-container');
    if (data.projects && data.projects.length > 0) {
        data.projects.forEach(project => {
            const tools = project.tools.map(tool => `<span class="skill-tag" style="font-size: 0.8rem; padding: 0.2rem 0.6rem;">${tool}</span>`).join('');
            projectsContainer.innerHTML += `
                <div class="project-card">
                    <h3>${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="skill-tags" style="margin-bottom: 1.5rem;">
                        ${tools}
                    </div>
                    <div class="project-footer">
                        <a href="${project.link}" target="_blank" class="project-link">View Project <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        });
    } else {
        projectsContainer.innerHTML = '<p>Projects coming soon!</p>';
    }
}

// Add simple animation keyframes dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
