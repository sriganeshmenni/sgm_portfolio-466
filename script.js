
(function buildSocial3D() {
    const data = [
        { logo: 'assets/images/social/linkedin-logo.png', profile: 'assets/images/social/linkedin-profile.jpg', title: 'LinkedIn', username: 'sriganesh-menni', link: 'https://www.linkedin.com/in/sriganesh-menni' },
        { logo: 'assets/images/social/github-logo.png', profile: 'assets/images/social/github-profile.jpg', title: 'GitHub', username: 'sriganeshmenni', link: 'https://github.com/sriganeshmenni' },
        { logo: 'assets/images/social/insta-logo.png', profile: 'assets/images/social/insta-profile.jpg', title: 'Instagram', username: 'sriganeshmenni', link: 'https://instagram.com/sriganeshmenni' },
        { logo: 'assets/images/social/twitter-logo.png', profile: 'assets/images/social/twitter-profile.jpg', title: 'Twitter', username: 'sriganeshmenni', link: 'https://twitter.com/sriganeshmenni' },
        { logo: 'assets/images/social/threads-logo.png', profile: 'assets/images/social/threads-profile.jpg', title: 'Threads', username: 'sriganeshmenni', link: 'https://threads.net/@sriganeshmenni' },
        { logo: 'assets/images/social/wa-logo.png', profile: 'assets/images/social/wa-profile.jpg', title: 'WhatsApp', username: 'sriganeshmenni', link: 'https://wa.me/919000000000' },
        { logo: 'assets/images/social/naukri-logo.png', profile: 'assets/images/social/naukri-profile.jpg', title: 'Naukri', username: 'sriganeshmenni', link: 'https://www.naukri.com/mnjuser/profile' },
        { logo: 'assets/images/social/fb-logo.png', profile: 'assets/images/social/fb-pofile.jpg', title: 'Facebook', username: 'sriganeshmenni', link: 'https://facebook.com/sriganeshmenni' }
    ];
    const carousel = document.getElementById('sm3d-carousel');
    const dots = document.getElementById('sm3d-dots');
    const prevBtn = document.getElementById('sm3d-prev');
    const nextBtn = document.getElementById('sm3d-next');
    if (!carousel || !dots || !prevBtn || !nextBtn) return;
    let index = 0, playing = true, timer = null, interval = 2500;
    function createCard(item, i) {
        const el = document.createElement('div');
        el.className = 'sm3d-card'; el.dataset.i = i;
        el.innerHTML = `
                <div class="sm3d-profile-photo">
                    <img src="${item.profile}" alt="Profile Photo" class="sm3d-profile-img">
                </div>
                <div class="sm3d-content">
                    <img src="${item.logo}" alt="${item.title} Logo" class="sm3d-logo-img">
                    <div class="sm3d-title">${item.title}</div>
                    <div class="sm3d-username">@${item.username}</div>
                    <a class="sm3d-btn" href="${item.link}" target="_blank">Visit</a>
                </div>
            `;
        el.addEventListener('click', () => goTo(i));
        return el;
    }
    function build() {
        carousel.innerHTML = ''; dots.innerHTML = '';
        data.forEach((d, i) => {
            carousel.appendChild(createCard(d, i));
            const dot = document.createElement('div'); dot.className = 'dot'; dot.dataset.i = i; dot.onclick = () => goTo(i); dots.appendChild(dot);
        });
        update();
    }
    function update() {
        const cards = [...carousel.children];
        const total = cards.length;
        const half = Math.floor(total / 2);
        cards.forEach((el, i) => {
            let r = i - index; if (r > half) r -= total; if (r < -half) r += total;
            const abs = Math.abs(r);
            const angle = r * 20;
            const tx = r * 200;
            const tz = -abs * 160;
            const scale = 1 - Math.min(abs * 0.15, 0.6);
            const opacity = abs > 3 ? 0 : 1 - abs * 0.22;
            el.style.setProperty('--tx', tx + 'px');
            el.style.setProperty('--tz', tz + 'px');
            el.style.setProperty('--rot', angle + 'deg');
            el.style.setProperty('--s', scale);
            el.style.setProperty('--o', opacity);
            el.style.transform = `translate(-50%,-50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${angle}deg) scale(${scale})`;
            el.style.opacity = opacity;
            el.classList.toggle('center', i === index);
        });
        [...dots.children].forEach((d, j) => d.classList.toggle('active', j === index));
    }
    function goTo(i) { const total = data.length; index = ((i % total) + total) % total; update(); resetTimer(); }
    function prev() { goTo(index - 1); } function next() { goTo(index + 1); }
    prevBtn.onclick = () => { next(); };
    nextBtn.onclick = () => { prev(); };
    function clearTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function resetTimer() { clearTimer(); timer = setInterval(() => next(), interval); }
    window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); });
    build(); resetTimer();
})();


window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 500);
    }, 1500);
});


const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
navLinks.forEach(link => {
    link.addEventListener('click', () => navMenu.classList.contains('active') && navMenu.classList.remove('active'));
});


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg'), antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(50);
const pointLight = new THREE.PointLight(0x00f7ff, 2);
pointLight.position.set(0, 0, 20);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.05);
scene.add(pointLight, ambientLight);


const particleCount = 7000;
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);
const color1 = new THREE.Color(0x00f7ff);
const color2 = new THREE.Color(0xff00ff);
for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = Math.random() * 100 + 20;
    const theta = THREE.MathUtils.randFloatSpread(360);
    const phi = THREE.MathUtils.randFloatSpread(360);
    positions[i3] = radius * Math.sin(theta) * Math.cos(phi);
    positions[i3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
    positions[i3 + 2] = radius * Math.cos(theta);
    const mixedColor = color1.clone().lerp(color2, Math.random());
    colors[i3] = mixedColor.r; colors[i3 + 1] = mixedColor.g; colors[i3 + 2] = mixedColor.b;
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
const particleMaterial = new THREE.PointsMaterial({ size: 0.2, vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);


let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) / 100;
    mouseY = (event.clientY - window.innerHeight / 2) / 100;
});
const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    particles.rotation.y = elapsedTime * 0.05;
    particles.rotation.x = elapsedTime * 0.02;
    camera.position.x += (mouseX - camera.position.x) * 0.02;
    camera.position.y += (-mouseY - camera.position.y) * 0.02;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
}
animate();


window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


const animatedSections = document.querySelectorAll('.animate-on-scroll');
const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });
animatedSections.forEach(section => sectionObserver.observe(section));


const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.id;
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === currentId) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { rootMargin: '-40% 0px -40% 0px' });
sections.forEach(section => navObserver.observe(section));


const certData = [
    { title: "Redhat", description: "Issued by Redhat.", img: "assets/images/thumbnails/redhat.png", link: "Certificates/23A91A05B2 - Redhat.pdf" },
    { title: "Java", description: "Issued by Oracle.", img: "assets/images/thumbnails/java.png", link: "Certificates/23A91A05B2-Java.pdf" },
    { title: "Python", description: "Issued by Cisco.", img: "assets/images/thumbnails/python.png", link: "Certificates/23A91A05B2-Python.pdf" },
    { title: "REDHAT", description: "Issued by Redhat.", img: "assets/images/thumbnails/redhat2.png", link: "Certificates/23A91A05B2-REDHAT.pdf" },
    { title: "C", description: "Issued by Cisco.", img: "assets/images/thumbnails/c.png", link: "Certificates/Cisco - c.pdf" },
    { title: "C++", description: "Issued by Cisco.", img: "assets/images/thumbnails/cpp.png", link: "Certificates/Cisco - cpp.pdf" },
    { title: "Cybersecurity Essential", description: "Issued by Cisco.", img: "assets/images/thumbnails/cybersecurity_essential.png", link: "Certificates/Cisco - cybersecurity essential .pdf" },
    { title: "Cybersecurity Instruction", description: "Issued by Cisco.", img: "assets/images/thumbnails/cybersecurity_instruction.png", link: "Certificates/Cisco - cybersecurity instruction .pdf" },
    { title: "Python", description: "Issued by Cisco.", img: "assets/images/thumbnails/python2.png", link: "Certificates/Cisco-python.pdf" },
    { title: "Cloud Computing", description: "Issued by NPTEL.", img: "assets/images/thumbnails/cloud_computing.png", link: "Certificates/Cloud Computing.pdf" },
    { title: "CSS Essentials", description: "Issued by Cisco.", img: "assets/images/thumbnails/css_essentials.png", link: "Certificates/CSSEssentialsv120250905-32-dd3fcs.pdf" },
    { title: "HTML and CSS", description: "Issued by Pearson.", img: "assets/images/thumbnails/html_css.png", link: "Certificates/HTML and CSS.pdf" },
    { title: "HTML Essentials", description: "Issued by Cisco.", img: "assets/images/thumbnails/html_essentials.png", link: "Certificates/HTMLEssentialsv120250905-32-3lgyrg.pdf" },
    { title: "Java Foundation", description: "Issued by Oracle.", img: "assets/images/thumbnails/java_foundation.png", link: "Certificates/JavaFoundation.pdf" },
    { title: "Java Fundamentals", description: "Issued by Oracle.", img: "assets/images/thumbnails/java_fundamentals.png", link: "Certificates/JavaFundamentals.pdf" },
    { title: "Java Programming", description: "Issued by Oracle.", img: "assets/images/thumbnails/java_programming.png", link: "Certificates/JavaProgramming.pdf" },
    { title: "Operating System", description: "Issued by NPTEL.", img: "assets/images/thumbnails/operating_system.png", link: "Certificates/Operating_System.pdf" }
];

const track = document.querySelector('.cert-slider-track');
const dotsContainer = document.querySelector('.slider-dots');
certData.forEach((cert, index) => {
    const slide = document.createElement('div');
    slide.className = 'cert-slide';
    slide.innerHTML = `
        <div class="cert-image">
            <img src="${cert.img}" alt="${cert.title}">
        </div>
        <div class="cert-details">
            <h3>${cert.title}</h3>
            <p>${cert.description}</p>
            <a href="${cert.link}" class="cert-download-btn" download>Download</a>
        </div>
    `;
    track.appendChild(slide);

    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.dataset.index = index;
    dotsContainer.appendChild(dot);
});

const prevButton = document.querySelector('.slider-btn.prev');
const nextButton = document.querySelector('.slider-btn.next');
const slides = Array.from(track.children);
const dots = Array.from(dotsContainer.children);
let currentIndex = 0;
let slideInterval;

const updateSlider = (newIndex) => {

    if (!slides[newIndex] || slides[newIndex].clientWidth === 0) return;

    const slideWidth = slides[newIndex].clientWidth;
    track.style.transform = `translateX(-${slideWidth * newIndex}px)`;

    if (dots[currentIndex]) dots[currentIndex].classList.remove('active');
    if (dots[newIndex]) dots[newIndex].classList.add('active');

    currentIndex = newIndex;
};

const nextSlide = () => {
    const newIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
    updateSlider(newIndex);
};

const stopSlideshow = () => clearInterval(slideInterval);
const startSlideshow = () => {
    stopSlideshow();
    slideInterval = setInterval(nextSlide, 3000);
};


if (dots.length > 0) {
    dots[0].classList.add('active');
}


nextButton.addEventListener('click', () => {
    nextSlide();
    startSlideshow();
});

prevButton.addEventListener('click', () => {
    const newIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
    updateSlider(newIndex);
    startSlideshow();
});

dotsContainer.addEventListener('click', e => {
    const targetDot = e.target.closest('span.dot');
    if (!targetDot) return;
    const newIndex = parseInt(targetDot.dataset.index);
    updateSlider(newIndex);
    startSlideshow();
});


const sliderContainer = document.querySelector('.cert-slider-container');
sliderContainer.addEventListener('mouseenter', stopSlideshow);
sliderContainer.addEventListener('mouseleave', startSlideshow);


window.addEventListener('load', () => {
    setTimeout(() => {
        updateSlider(0);
        startSlideshow();
    }, 200);
});


const typewriterElement = document.getElementById('typewriter');
if (typewriterElement) {
    const phrases = ["Web Developer", "RHCSA Certified", "React Native Enthusiatic", "Creative Coder"];
    let phraseIndex = 0;
    let letterIndex = 0;
    let currentPhrase = "";
    let isDeleting = false;

    function type() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            currentPhrase = current.substring(0, letterIndex - 1);
            letterIndex--;
        } else {
            currentPhrase = current.substring(0, letterIndex + 1);
            letterIndex++;
        }
        typewriterElement.textContent = currentPhrase;

        let typeSpeed = 150;
        if (isDeleting) {
            typeSpeed /= 2;
        }

        if (!isDeleting && letterIndex === current.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();
}


(function setupProjectVault() {
    const projectData = [
        {
            title: "SkillSwap (Full-Stack Platform)",
            description: "Peer-to-peer skill exchange platform with career guidance, live sessions, and external referrals.",
            tech: "React, Node.js, Express, MongoDB",
            img: "./assets/images/thumbnails/skillswap.jpg",
            liveLink: "#",
            githubLink: "https://github.com/sriganeshmenni"
        },
        {
            title: "Care Connect (Healthcare Platform)",
            description: "AI-powered health website with interactive animations, chatbot, fitness tracking, and smart diet coaching.",
            tech: "HTML, CSS, JS, AI API",
            img: "./assets/images/thumbnails/careconnect.jpg",
            liveLink: "https://ganeshmenni.github.io/connect/",
            githubLink: "#"
        },
        {
            title: "Portfolio Website",
            description: "A dynamic, futuristic portfolio to showcase my skills and projects, built with Three.js and modern web technologies.",
            tech: "HTML, CSS, JavaScript, Three.js",
            img: "./assets/images/thumbnails/portfolio.jpg",
            liveLink: "#",
            githubLink: "#"
        },
        {
            title: "Oryx (Concept)",
            description: "A conceptual design for a next-generation operating system interface with a focus on productivity and aesthetics.",
            tech: "UI/UX Design, Figma",
            img: "./assets/images/thumbnails/oryx.jpg",
            liveLink: "https://sanjaysahoo21.github.io/Oryx/index.html",
            githubLink: "#"
        }
    ];

    function init() {
        const track = document.querySelector('.project-slider-track');
        const upBtn = document.querySelector('.project-slider-btn.up');
        const downBtn = document.querySelector('.project-slider-btn.down');
        const container = document.querySelector('.project-slider-container');
        if (!track || !upBtn || !downBtn || !container) return;


        projectData.forEach(p => {
            const slide = document.createElement('div');
            slide.className = 'project-slide';
            slide.innerHTML = `
                <div class="project-image-links">
                    <img src="${p.img}" alt="${p.title}">
                </div>
                <div class="project-details">
                    <h3>${p.title}</h3>
                    <p>${p.description}</p>
                    <p class="tech-stack">Tech: ${p.tech}</p>
                    <div class="project-links">
                        <a href="${p.liveLink}" target="_blank" rel="noopener noreferrer"><i class="fas fa-external-link-alt"></i> Live</a>
                        <a href="${p.githubLink}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> Code</a>
                    </div>
                </div>
            `;
            track.appendChild(slide);
        });

        const slides = Array.from(track.children);
        if (slides.length === 0) return;

        let current = 0;
        let intervalId = null;

        function update(index) {
            const h = slides[0].clientHeight;
            track.style.transform = `translateY(-${h * index}px)`;
            current = index;

            slides.forEach((s, i) => {
                s.style.opacity = (i === index) ? '1' : '0.6';
                s.style.transform = (i === index) ? 'translateY(0)' : 'translateY(8px)';
            });
        }

        function next() {
            update((current + 1) % slides.length);
        }
        function prev() {
            update((current - 1 + slides.length) % slides.length);
        }

        downBtn.addEventListener('click', () => { next(); restart(); });
        upBtn.addEventListener('click', () => { prev(); restart(); });

        container.addEventListener('mouseenter', () => { clearInterval(intervalId); });
        container.addEventListener('mouseleave', () => { start(); });

        function start() {
            clearInterval(intervalId);
            intervalId = setInterval(next, 4500);
        }
        function restart() { start(); }


        window.addEventListener('load', () => {
            setTimeout(() => { update(0); start(); }, 60);
        });


        window.addEventListener('resize', () => { update(current); });
    }


    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


(function setupProjectTilt() {
    const container = document.querySelector('.project-slider-container');
    if (!container) return;

    let activeSlide = null;

    function onMove(e) {

        const rect = container.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;


        const track = container.querySelector('.project-slider-track');
        if (!track) return;
        const slides = Array.from(track.children);


        const h = slides[0] ? slides[0].clientHeight : 0;
        const transformY = Math.abs(parseFloat(track.style.transform.replace('translateY(', '').replace('px)', '')) || 0);
        const index = Math.round(transformY / h) || 0;
        const slide = slides[index];
        if (!slide) return;


        if (activeSlide && activeSlide !== slide) {
            activeSlide.classList.remove('active');
        }
        activeSlide = slide;
        activeSlide.classList.add('active');


        const cx = (x - 0.5) * 18;
        const cy = (y - 0.5) * -14;
        activeSlide.style.transform = `rotateX(${cy}deg) rotateY(${cx}deg) translateZ(8px)`;


        activeSlide.style.setProperty('--gx', `${x * 100}%`);
        activeSlide.style.setProperty('--gy', `${y * 100}%`);
    }

    function onLeave() {
        if (!activeSlide) return;
        activeSlide.classList.remove('active');
        activeSlide.style.transform = '';
        activeSlide = null;
    }

    container.addEventListener('mousemove', onMove);
    container.addEventListener('mouseleave', onLeave);
})();