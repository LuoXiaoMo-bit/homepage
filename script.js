document.addEventListener('DOMContentLoaded', function() {
    initTypingEffect();
    initNavigation();
    initSkillBars();
    initScrollAnimations();
    initGlitchEffects();
    initContactForm();
    initParallaxEffect();
});

function initTypingEffect() {
    const textElement = document.querySelector('.typing-text');
    const texts = [
        '上海财经大学 2023级',
        '经济统计系',
        '深度学习开发',
        '游戏AI工程师',
        '未来游戏开发者'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            textElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            textElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.cyber-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
}

function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const barFill = bar.querySelector('.skill-bar-fill');
            const percentage = bar.getAttribute('data-width');
            const barTop = bar.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (barTop < windowHeight - 100) {
                setTimeout(() => {
                    barFill.style.width = `${percentage}%`;
                }, 200);
            }
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) {
        observer.observe(skillsSection);
    }

    window.addEventListener('scroll', animateSkillBars);
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.about-card, .project-card, .skills-category, .contact-item');

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

function initGlitchEffects() {
    const glitchElements = document.querySelectorAll('.glitch');

    glitchElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch-skew 0.5s infinite';
        });

        element.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
    });

    document.addEventListener('mousemove', function(e) {
        const glitchOverlay = document.querySelector('.glitch-overlay');
        if (glitchOverlay) {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            glitchOverlay.style.opacity = 0.03 + Math.abs(x * 0.02) + Math.abs(y * 0.02);
        }
    });
}

function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('.form-input');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--primary-magenta)';
                } else {
                    input.style.borderColor = 'rgba(0, 240, 255, 0.2)';
                }
            });

            if (isValid) {
                const submitButton = form.querySelector('.submit-button');
                submitButton.innerHTML = '<span class="button-text">发送中...</span>';
                submitButton.disabled = true;

                setTimeout(() => {
                    submitButton.innerHTML = '<span class="button-text">消息已发送！</span>';
                    submitButton.style.background = 'var(--primary-cyan)';
                    submitButton.style.color = 'var(--dark-bg)';
                    
                    form.reset();
                    
                    setTimeout(() => {
                        submitButton.innerHTML = '<span class="button-text">发送消息</span>';
                        submitButton.style.background = '';
                        submitButton.style.color = '';
                        submitButton.disabled = false;
                    }, 3000);
                }, 1500);
            }
        });

        form.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', function() {
                if (!this.value.trim()) {
                    this.parentElement.classList.remove('focused');
                }
            });
        });
    }
}

function initParallaxEffect() {
    const heroDecoration = document.querySelector('.hero-decoration');
    const hologramContainer = document.querySelector('.hologram-container');

    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;

        if (heroDecoration) {
            heroDecoration.style.transform = `translateY(${scrollPosition * 0.3}px)`;
        }

        if (hologramContainer) {
            hologramContainer.style.transform = `translate(-50%, -50%) rotate(${scrollPosition * 0.1}deg)`;
        }

        document.querySelectorAll('.hologram-ring').forEach((ring, index) => {
            const rotationSpeed = 0.05 + index * 0.02;
            const currentRotation = parseFloat(ring.style.transform?.match(/rotate\(([-\d.]+)deg\)/)?.[1] || 0);
            const newRotation = currentRotation + rotationSpeed;
            ring.style.transform = `translate(-50%, -50%) rotate(${newRotation}deg)`;
        });
    });
}

window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    .form-group.focused .form-input {
        border-color: var(--primary-cyan) !important;
    }
    
    .cyber-button .button-glitch {
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        animation: button-glitch 2s infinite;
    }
    
    @keyframes button-glitch {
        0% { left: -100%; }
        50% { left: 100%; }
        100% { left: 100%; }
    }
`;
document.head.appendChild(style);
