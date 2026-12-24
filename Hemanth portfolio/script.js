document.addEventListener('DOMContentLoaded', () => {

    // 1. TYPING EFFECT
   
new Typed('.multiple-text', {
    strings: [
        'MCA Student',
        'Aspiring Cloud Engineer',
        'Aspiring DevOps Engineer',
        'Web Developer'
    ],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1000,
    loop: true,
    cursorChar: '|',
});

    // 2. DATA CONFIGURATIONS
    
const techSkills = [
    {
        name: "Linux",
        icon: "bxl-tux",
        level: "Learning"
    },
    {
        name: "Python",
        icon: "bxl-python",
        level: "Learning"
    },
    {
        name: "HTML",
        icon: "bxl-html5",
        level: "Studied"
    },
    {
        name: "CSS",
        icon: "bxl-css3",
        level: "Studied"
    },
    {
        name: "Git",
        icon: "bxl-git",
        level: "Learning"
    },
    {
        name: "GitHub",
        icon: "bxl-github",
        level: "Learning"
    },
    {
        name: "AWS",
        icon: "bxl-aws",
        level: "Learning"
    },
    {
        name: "Docker",
        icon: "bxl-docker",
        level: "Learning"
    },
    {
        name: "Kubernetes",
        icon: "bxl-kubernetes",
        level: "Learning"
    },
    {
        name: "Networking",
        icon: "bx-network-chart",
        level: "Studied"
    }
];

    const certificates = [
        { title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", org : "Oracle University", img: "images/oracle.png" },
        { title: "Introduction to Python for Developers", org: "DataCamp", img: "images/Data_camp01.png" },
        { title: "Introduction to Python", org: "DataCamp", img: "images/Data_camp02.png" },
        { title: "INTRODUCTION TO INDUSTRY 4.0 AND INDUSTRIAL INTERNET OF THINGS", org: "NPTEL", img: "images/NPTEL Certification.jpeg" }
   
    ];

    

        // {
        //     title: "TCS Tech Bytes Finalist",
        //     org: "Regional Finals",
        //     img: "images/cer3hemanth.png",
        //     desc: "Recognized among top IT quiz participants in the state."
        // }


    // 3. RENDER SKILLS GRID
    const skillGrid = document.getElementById('skills-grid');
    if (skillGrid) {
        skillGrid.innerHTML = techSkills.map(s => `
            <div class="col-6 col-md-4 col-lg-2">
                <div class="skill-card">
                    <i class='bx ${s.icon}'></i>
                    <h4>${s.name}</h4>
                    <div class="skill-status">${s.level}</div>
                </div>
            </div>`).join('');
    }

    // 4. DYNAMIC CARD RENDERER (Shared for Certs & Achievements)
    const renderCards = (containerId, dataList) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = dataList.map(item => `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="cert-card glass-container-outer">
                    <div class="cert-img-container">
                        <img src="${item.img}" alt="${item.title}" class="cert-img">
                        <div class="cert-hover-overlay">
                              <button class="certificate-btn"
        onclick="openCertificate('${item.img}')">
    View Details
</button>
                        </div>
                    </div>
                    <div class="cert-details">
                        <span class="cert-org">${item.org}</span>
                        <h3>${item.title}</h3>
                        ${item.desc ? `<p class="achievement-desc">${item.desc}</p>` : ''}
                    </div>
                </div>
            </div>`).join('');
    };

    // Execute Rendering
    renderCards('certificate-grid', certificates);

    // 5. GLOBAL INTERACTION (Tilt & Spotlight)
    // Targeting all card types including the new achievement cards
    const cards = document.querySelectorAll(".glass-container-outer, .skill-card, .stack-card, .cert-card");
    const glow = document.querySelector('.cursor-glow');

    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(cards, {
            max: 8,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (glow) {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        }

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--x", `${e.clientX - rect.left}px`);
            card.style.setProperty("--y", `${e.clientY - rect.top}px`);
        });
    });

    // 6. DYNAMIC BACKGROUND GRID
    const bg = document.getElementById('grid-background');
    const generateGrid = () => {
        if (!bg) return;
        bg.innerHTML = '';
        const boxSize = 50;
        const count = Math.floor(window.innerWidth / boxSize) * Math.floor(window.innerHeight / boxSize);
        for (let i = 0; i < count; i++) {
            const box = document.createElement('div');
            box.classList.add('grid-box');
            bg.appendChild(box);
        }
    };
    generateGrid();
    window.addEventListener('resize', generateGrid);
});

function openCertificate(imagePath) {
    const modal = document.getElementById("certificateModal");
    const image = document.getElementById("fullCertificate");

    image.src = imagePath;
    modal.style.display = "flex";
}

function closeCertificate() {
    document.getElementById("certificateModal").style.display = "none";
    document.getElementById("fullCertificate").src = "";
}
