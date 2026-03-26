// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = '';
    }, 1500);
});
document.body.style.overflow = 'hidden';

// ============================================
// CURSOR GLOW EFFECT
// ============================================
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';
    if (!cursorGlow.classList.contains('visible')) {
        cursorGlow.classList.add('visible');
    }
});

document.addEventListener('mouseleave', () => {
    cursorGlow.classList.remove('visible');
});

// ============================================
// TYPING ANIMATION
// ============================================
const typedTextElement = document.getElementById('typedText');
const phrases = [
    'Cloud/DevOps Enthusiast',
    'Full-Stack Developer',
    'Problem Solver',
    'Tech Explorer'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll to top button
    if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });

    lastScrollY = scrollY;
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// MOBILE NAVIGATION
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
});

// Close mobile nav on link click
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
    });
});

// ============================================
// SCROLL REVEAL ANIMATIONS (ENHANCED)
// ============================================
function initRevealAnimations() {
    // Section headers - scale in
    document.querySelectorAll('.section-header').forEach(el => {
        el.classList.add('reveal', 'reveal-scale');
    });

    // About content - slide from left
    document.querySelectorAll('.about-content').forEach(el => {
        el.classList.add('reveal', 'reveal-left');
    });

    // About terminal - slide from right
    document.querySelectorAll('.about-terminal').forEach(el => {
        el.classList.add('reveal', 'reveal-right');
    });

    // Education timeline - stagger
    document.querySelectorAll('.timeline').forEach(el => {
        el.classList.add('stagger-children');
    });
    document.querySelectorAll('.timeline-item').forEach(el => {
        el.classList.add('reveal', 'reveal-up');
    });

    // Skill categories - fade up with stagger
    document.querySelectorAll('.skills-grid').forEach(el => {
        el.classList.add('stagger-children');
    });
    document.querySelectorAll('.skill-category').forEach(el => {
        el.classList.add('reveal', 'reveal-up');
    });

    // Project cards - scale
    document.querySelectorAll('.project-card').forEach(el => {
        el.classList.add('reveal', 'reveal-scale');
    });

    // Achievement cards - stagger
    document.querySelectorAll('.achievements-grid').forEach(el => {
        el.classList.add('stagger-children');
    });
    document.querySelectorAll('.achievement-card').forEach(el => {
        el.classList.add('reveal', 'reveal-up');
    });

    // Contact cards - stagger
    document.querySelectorAll('.contact-grid').forEach(el => {
        el.classList.add('stagger-children');
    });
    document.querySelectorAll('.contact-card').forEach(el => {
        el.classList.add('reveal', 'reveal-up');
    });

    // About stats stagger
    document.querySelectorAll('.about-stats').forEach(el => {
        el.classList.add('stagger-children');
    });

    // Skill tags stagger
    document.querySelectorAll('.skill-tags').forEach(el => {
        el.classList.add('stagger-children');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Don't unobserve so we can re-trigger if needed
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
        observer.observe(el);
    });
}

initRevealAnimations();

// ============================================
// TERMINAL TYPING ANIMATION
// ============================================
function initTerminalAnimation() {
    const terminalLines = document.querySelectorAll('.terminal-line, .terminal-output');

    terminalLines.forEach(line => {
        line.classList.add('terminal-line-animate');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const terminal = entry.target;
                const lines = terminal.querySelectorAll('.terminal-line-animate');
                lines.forEach((line, index) => {
                    setTimeout(() => {
                        line.classList.add('typed');
                    }, index * 300);
                });
                observer.unobserve(terminal);
            }
        });
    }, { threshold: 0.3 });

    const terminalBody = document.querySelector('.terminal-body');
    if (terminalBody) {
        observer.observe(terminalBody);
    }
}

initTerminalAnimation();

// ============================================
// 3D TILT EFFECT ON CODE WINDOW
// ============================================
function initTiltEffect() {
    const codeWindow = document.querySelector('.hero-visual');
    if (!codeWindow) return;

    codeWindow.addEventListener('mousemove', (e) => {
        const rect = codeWindow.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        const inner = codeWindow.querySelector('.code-window');
        if (inner) {
            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });

    codeWindow.addEventListener('mouseleave', () => {
        const inner = codeWindow.querySelector('.code-window');
        if (inner) {
            inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        }
    });
}

initTiltEffect();

// ============================================
// MAGNETIC EFFECT ON BUTTONS
// ============================================
function initMagneticEffect() {
    const buttons = document.querySelectorAll('.btn, .social-link');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

initMagneticEffect();

// ============================================
// RIPPLE EFFECT ON CARDS
// ============================================
function initRippleEffect() {
    const cards = document.querySelectorAll('.contact-card, .stat-card, .skill-category');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

initRippleEffect();

// ============================================
// BACKGROUND PARTICLES (ENHANCED)
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    const colors = [
        'rgba(108, 99, 255, 0.4)',
        'rgba(0, 212, 170, 0.3)',
        'rgba(255, 107, 157, 0.3)',
        'rgba(108, 99, 255, 0.2)'
    ];

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 5 + 1;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 20;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        particle.style.left = left + '%';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';

        container.appendChild(particle);
    }
}

createParticles();

// ============================================
// PARALLAX EFFECT ON SCROLL
// ============================================
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            const speed = 0.3;
            if (heroVisual) {
                heroVisual.style.transform = `translateY(${scrollY * speed}px)`;
            }
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrollY * speed * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
            }
        }
    });
}

initParallax();

// ============================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// TEXT COUNTER ANIMATION (for future stats)
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        element.textContent = Math.floor(progress * target);
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = target;
        }
    };
    requestAnimationFrame(step);
}

// ============================================
// SKILL TAG HOVER SOUND EFFECT (visual pulse)
// ============================================
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        tag.style.animation = 'none';
        tag.offsetHeight; // trigger reflow
        tag.style.animation = '';
    });
});

// ============================================
// DYNAMIC GREETING BASED ON TIME
// ============================================
function setGreeting() {
    const hour = new Date().getHours();
    const badge = document.querySelector('.hero-badge');
    if (!badge) return;

    const dot = badge.querySelector('.badge-dot');
    const dotHTML = dot ? dot.outerHTML : '';

    // Keep the "Open to Opportunities" text but we could customize it in the future
}

setGreeting();

// ============================================
// INTERACTIVE TERMINAL
// ============================================
function initInteractiveTerminal() {
    const terminalBody = document.getElementById('terminalBody');
    const terminalInput = document.getElementById('terminalInput');
    if (!terminalBody || !terminalInput) return;

    const commandHistory = [];
    let historyIndex = -1;

    // Command definitions
    const commands = {
        help: () => {
            return `
<span class="info">Available commands:</span>
<hr class="term-divider">
  <span class="label">whoami</span>       <span class="value">— Learn about me</span>
  <span class="label">education</span>    <span class="value">— My academic background</span>
  <span class="label">skills</span>       <span class="value">— My technical skills</span>
  <span class="label">projects</span>     <span class="value">— View my projects</span>
  <span class="label">achievements</span> <span class="value">— View my milestones</span>
  <span class="label">certificates</span> <span class="value">— My credentials & courses</span>
  <span class="label">goals</span>        <span class="value">— My career aspirations</span>
  <span class="label">contact</span>     <span class="value">— How to reach me</span>
  <span class="label">social</span>      <span class="value">— My social profiles</span>
  <span class="label">date</span>        <span class="value">— Current date & time</span>
  <span class="label">clear</span>       <span class="value">— Clear the terminal</span>
  <span class="label">help</span>        <span class="value">— Show this help menu</span>
`;
        },

        whoami: () => {
            return `
<span class="accent">┌─────────────────────────────────────────┐</span>
<span class="accent">│</span>  <span class="highlight">👋 Hi, I'm Aditya!</span>                      <span class="accent">│</span>
<span class="accent">├─────────────────────────────────────────┤</span>
<span class="accent">│</span>                                         <span class="accent">│</span>
<span class="accent">│</span>  I am an aspiring B.Tech Computer       <span class="accent">│</span>
<span class="accent">│</span>  Science student interested in Cloud     <span class="accent">│</span>
<span class="accent">│</span>  Computing and DevOps. I am also         <span class="accent">│</span>
<span class="accent">│</span>  passionate about full-stack development <span class="accent">│</span>
<span class="accent">│</span>  and enjoy building web applications     <span class="accent">│</span>
<span class="accent">│</span>  and exploring modern technologies.      <span class="accent">│</span>
<span class="accent">│</span>                                         <span class="accent">│</span>
<span class="accent">│</span>  <span class="label">Role:</span>  <span class="value">Aspiring Cloud/DevOps Engineer</span> <span class="accent">│</span>
<span class="accent">│</span>  <span class="label">Focus:</span> <span class="value">Scalable & Efficient Systems</span>  <span class="accent">│</span>
<span class="accent">│</span>  <span class="label">Motto:</span> <span class="value">Always learning 🚀</span>             <span class="accent">│</span>
<span class="accent">│</span>                                         <span class="accent">│</span>
<span class="accent">└─────────────────────────────────────────┘</span>
`;
        },

        education: () => {
            return `
<span class="info">🎓 Education</span>
<hr class="term-divider">
  <span class="highlight">1. Bachelor of Technology (CSE)</span>
     <span class="label">Inst:</span>     <span class="value">Lovely Professional University, Punjab</span>
     <span class="label">Date:</span>     <span class="value">Aug 2023 – Present</span>
     <span class="label">CGPA:</span>     <span class="accent">7.2</span>

  <span class="highlight">2. Intermediate (12th - PCM)</span>
     <span class="label">Inst:</span>     <span class="value">New Age Public School, Bhopal</span>
     <span class="label">Date:</span>     <span class="value">Apr 2022 – Mar 2023</span>
     <span class="label">Score:</span>    <span class="accent">84%</span>

  <span class="highlight">3. Matriculation (10th)</span>
     <span class="label">Inst:</span>     <span class="value">New Age Public School, Bhopal</span>
     <span class="label">Date:</span>     <span class="value">Apr 2020 – Mar 2021</span>
     <span class="label">Score:</span>    <span class="accent">80%</span>
`;
        },

        skills: () => {
            return `
<span class="info">⚡ Technical Skills</span>
<hr class="term-divider">
  <span class="label">Frontend:</span>   <span class="value">HTML5 • CSS3 • JavaScript • React.js • EJS</span>
  <span class="label">Backend:</span>    <span class="value">Node.js • Express.js • REST APIs • Passport.js</span>
  <span class="label">Database:</span>   <span class="value">MongoDB • Mongoose</span>
  <span class="label">DevOps:</span>     <span class="value">AWS • Docker • Git & GitHub • Linux • CI/CD</span>
  <span class="label">Stack:</span>      <span class="accent">MERN (MongoDB, Express, React, Node)</span>
`;
        },

        projects: () => {
            return `
<span class="info">🚀 Projects</span>
<hr class="term-divider">
  <span class="highlight">1. Anonymous Confession Platform</span>
     <span class="label">Stack:</span>  <span class="value">MongoDB • Express.js • React • Node.js</span>
     <span class="label">Date:</span>   <span class="value">January 2026</span>
     <span class="label">Desc:</span>   <span class="value">Full-stack anonymous confession platform with</span>
             <span class="value">secure posting, reactions & confession history.</span>
             <span class="value">Google OAuth auth with Passport.js.</span>
     <span class="label">Repo:</span>   <a class="link" href="https://github.com/adityaa099/Confession-WebPage" target="_blank">github.com/adityaa099/Confession-WebPage</a>

  <span class="highlight">2. RealTime Collaborative Whiteboard</span>
     <span class="label">Stack:</span>  <span class="value">MERN • Socket.IO • WebSockets • Canvas API</span>
     <span class="label">Date:</span>   <span class="value">February 2026</span>
     <span class="label">Desc:</span>   <span class="value">Multi-user real-time whiteboard with live drawing</span>
             <span class="value">sync using WebSockets & Socket.IO.</span>
             <span class="value">Interactive brush, colors & shared canvas.</span>
     <span class="label">Repo:</span>   <a class="link" href="https://github.com/adityaa099/Realtime-WhiteBoard" target="_blank">github.com/adityaa099/Realtime-WhiteBoard</a>
     <span class="label">Live:</span>   <a class="link" href="https://realtime-white-board-ilauvpikz-adityachouksey94-3035s-projects.vercel.app/" target="_blank">View Live Demo</a>

  <span class="value">💡 More projects coming soon — stay tuned!</span>
`;
        },

        achievements: () => {
            return `
<span class="info">🏆 Key Achievements</span>
<hr class="term-divider">
  <span class="highlight">1. Codeforces</span>
     <span class="value">Achieved a peak rating, ranking in the top 25% of programmers globally.</span>

  <span class="highlight">2. INFERNOVERSE 2025</span>
     <span class="value">Secured 5th position at the 24-hour hackathon powered by GeeksforGeeks.</span>
`;
        },

        certificate: () => commands.certificates(),
        certficate: () => commands.certificates(),
        certificates: () => {
            return `
<span class="info">📜 Certifications & Courses</span>
<hr class="term-divider">
  <span class="highlight">1. Oracle Cloud Infrastructure Certified DevOps Professional</span>
     <span class="label">Issuer:</span> <span class="value">Oracle (2025)</span>

  <span class="highlight">2. Java Programming</span>
     <span class="label">Issuer:</span> <span class="value">Programming Certification</span>

  <span class="highlight">3. Data Structures and Algorithms</span>
     <span class="label">Issuer:</span> <span class="value">Computer Science Certification</span>

  <span class="highlight">4. Privacy and Security in Online Social Media</span>
     <span class="label">Issuer:</span> <span class="value">NPTEL · IIT Certification</span>

  <span class="highlight">5. Certificate Course on Ethical Hacking</span>
     <span class="label">Issuer:</span> <span class="value">Cybersecurity Certification</span>
`;
        },

        goals: () => {
            return `
<span class="info">🎯 Career Goals</span>
<hr class="term-divider">
  <span class="accent">►</span> <span class="value">Become a Cloud/DevOps Engineer</span>
  <span class="accent">►</span> <span class="value">Work on scalable, efficient systems</span>
  <span class="accent">►</span> <span class="value">Master AWS cloud infrastructure</span>
  <span class="accent">►</span> <span class="value">Contribute to open-source projects</span>
  <span class="accent">►</span> <span class="value">Build products that make a real impact</span>
  <span class="accent">►</span> <span class="value">Continuously learn & grow in tech 🌱</span>
`;
        },

        contact: () => {
            return `
<span class="info">📬 Contact Me</span>
<hr class="term-divider">
  <span class="label">GitHub:</span>    <a class="link" href="https://github.com/adityaa099" target="_blank">github.com/adityaa099</a>
  <span class="label">LinkedIn:</span>  <a class="link" href="https://linkedin.com/in/" target="_blank">linkedin.com/in/aditya</a>
  <span class="label">Email:</span>     <span class="value">Feel free to reach out! 💌</span>

  <span class="accent">💡 Tip: Type 'social' for direct links!</span>
`;
        },

        social: () => {
            return `
<span class="info">🌐 Social Profiles</span>
<hr class="term-divider">
  <span class="accent">⦿</span> <span class="label">GitHub:</span>    <a class="link" href="https://github.com/adityaa099" target="_blank">@adityaa099</a>
  <span class="accent">⦿</span> <span class="label">LinkedIn:</span>  <a class="link" href="https://linkedin.com/in/" target="_blank">Connect with me</a>

  <span class="value">Let's connect and build something great! 🤝</span>
`;
        },

        date: () => {
            const now = new Date();
            const options = {
                weekday: 'long', year: 'numeric', month: 'long',
                day: 'numeric', hour: '2-digit', minute: '2-digit',
                second: '2-digit', timeZoneName: 'short'
            };
            return `\n  <span class="accent">📅</span> <span class="value">${now.toLocaleDateString('en-US', options)}</span>\n  <span class="accent">⏰</span> <span class="value">${now.toLocaleTimeString('en-US')}</span>\n`;
        },

        clear: () => {
            return '__CLEAR__';
        }
    };

    // Add command output to terminal
    function addOutput(inputCmd, outputHTML) {
        // Show the command that was typed
        const inputLine = document.createElement('div');
        inputLine.className = 'term-line term-input-line';
        inputLine.innerHTML = `<span class="term-prompt">visitor@portfolio:~$</span> <span class="term-cmd">${escapeHTML(inputCmd)}</span>`;
        terminalBody.appendChild(inputLine);

        if (outputHTML === '__CLEAR__') {
            // Clear terminal
            terminalBody.innerHTML = '';
            return;
        }

        // Show the output
        const outputLine = document.createElement('div');
        outputLine.className = 'term-line term-output';
        outputLine.innerHTML = outputHTML;
        terminalBody.appendChild(outputLine);

        // Auto-scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Handle command input
    function processCommand(input) {
        const cmd = input.trim().toLowerCase();

        if (cmd === '') return;

        // Add to history
        commandHistory.unshift(cmd);
        historyIndex = -1;

        if (commands[cmd]) {
            const output = commands[cmd]();
            addOutput(input, output);
        } else {
            addOutput(input, `\n<span class="error">  Command not found: '${escapeHTML(cmd)}'</span>\n  <span class="value">Type</span> <span class="accent">help</span> <span class="value">to see available commands.</span>\n`);
        }
    }

    // Event listeners
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const input = terminalInput.value;
            processCommand(input);
            terminalInput.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = -1;
                terminalInput.value = '';
            }
        }
    });

    // Click anywhere on terminal to focus input
    document.querySelector('.live-terminal').addEventListener('click', () => {
        terminalInput.focus();
    });
}

initInteractiveTerminal();

// ============================================
// 3D CAROUSEL FUNCTIONALITY
// ============================================
class ProjectCarousel {
    constructor() {
        this.currentIndex = 0;
        this.items = [];
        this.track = document.getElementById('carouselTrack');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        if (!this.track) return;
        
        this.items = Array.from(this.track.querySelectorAll('.carousel-item'));
        this.totalItems = this.items.length;
        
        this.init();
    }
    
    init() {
        if (this.totalItems === 0) return;
        
        // Set initial positions
        this.updatePositions();
        
        // Event listeners
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        
        // Click items to center them
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => {
                const offset = (index - this.currentIndex + this.totalItems) % this.totalItems;
                if (offset !== 0) {
                    this.currentIndex = (this.currentIndex + offset) % this.totalItems;
                    this.updatePositions();
                }
            });
        });
    }
    
    updatePositions() {
        this.items.forEach((item, index) => {
            let position;
            const offset = (index - this.currentIndex + this.totalItems) % this.totalItems;
            
            if (offset === 0) {
                position = 'center';
            } else if (offset <= Math.floor(this.totalItems / 2)) {
                position = `right-${offset}`;
            } else {
                position = `left-${this.totalItems - offset}`;
            }
            
            // Remove all position classes
            item.className = 'carousel-item';
            item.setAttribute('data-position', position);
            
            // Add clickable class for side items
            if (position !== 'center') {
                item.classList.add('clickable');
            }
        });
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.totalItems;
        this.updatePositions();
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.totalItems) % this.totalItems;
        this.updatePositions();
    }
}

// Initialize carousel when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ProjectCarousel();
    });
} else {
    new ProjectCarousel();
}


