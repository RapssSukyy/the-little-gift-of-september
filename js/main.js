document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro');
    const mainContent = document.getElementById('main-content');
    const particlesContainer = document.getElementById('particles-bg');
    
    // Modal Elements
    const detailModal = document.getElementById('detail-modal');
    const modalBackdrop = detailModal.querySelector('.modal-backdrop');
    const closeModalBtn = detailModal.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBodyText = document.getElementById('modal-body-text');

    // --- Particle System ---
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const animDuration = Math.random() * 15 + 10;
            const animDelay = Math.random() * 10;
            
            particle.style.position = 'absolute';
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.top = `${top}%`;
            particle.style.animation = `floatParticle ${animDuration}s infinite linear`;
            particle.style.animationDelay = `${animDelay}s`;
            
            const colors = ['#EBD4D4', '#DED3E6', '#F2E7D5', '#FFFFFF'];
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.opacity = '0.5';
            
            particlesContainer.appendChild(particle);
        }
    }

    // --- Intro Transition ---
    setTimeout(() => {
        introScreen.classList.add('fade-out');
        setTimeout(() => {
            introScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            setTimeout(() => {
                mainContent.classList.add('visible');
                initScrollAnimations();
            }, 50);
        }, 2000); 
    }, 9000); // 9 seconds intro

    // --- Scroll to content ---
    const openStoryBtn = document.getElementById('open-story-btn');
    if (openStoryBtn) {
        openStoryBtn.addEventListener('click', () => {
            document.getElementById('notes').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- Intersection Observer for Animations ---
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('fade-up')) {
                        entry.target.classList.add('in-view');
                    }
                    
                    if (entry.target.classList.contains('typewriter-container') && !entry.target.classList.contains('typing-started')) {
                        entry.target.classList.add('typing-started');
                        startTypewriterSequence(entry.target);
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-up, .typewriter-container').forEach(el => {
            observer.observe(el);
        });
    }

    // --- Typewriter Effect ---
    function startTypewriterSequence(container) {
        const paragraphs = container.querySelectorAll('.typewriter-text');
        let currentParaIndex = 0;

        function typeNextParagraph() {
            if (currentParaIndex < paragraphs.length) {
                const p = paragraphs[currentParaIndex];
                const text = p.getAttribute('data-text');
                p.innerHTML = ''; 
                p.style.opacity = '1';
                
                let charIndex = 0;
                
                function typeChar() {
                    if (charIndex < text.length) {
                        if (text.charAt(charIndex) === '|') {
                            p.innerHTML += '<br>';
                        } else {
                            p.innerHTML += text.charAt(charIndex);
                        }
                        charIndex++;
                        setTimeout(typeChar, Math.random() * 40 + 30);
                    } else {
                        currentParaIndex++;
                        setTimeout(typeNextParagraph, 600);
                    }
                }
                typeChar();
            }
        }
        typeNextParagraph();
    }

    // --- Interactive Modal Logic ---
    const interactiveItems = document.querySelectorAll('.interactive-item');
    
    function openModal(title, content) {
        modalTitle.innerHTML = title;
        modalBodyText.innerHTML = content;
        detailModal.classList.add('active');
        // Prevent background scrolling while modal is open
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        detailModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    interactiveItems.forEach(item => {
        item.addEventListener('click', () => {
            const title = item.getAttribute('data-title');
            const content = item.getAttribute('data-content');
            openModal(title, content);
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && detailModal.classList.contains('active')) {
            closeModal();
        }
    });
});
