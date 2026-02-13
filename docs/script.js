// ===== ЭФФЕКТ ПЫЛЬЦЫ =====
class ParticleEffect {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        this.createParticles();
        this.animate();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor(window.innerWidth / 10);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 1.5 - 1,
                radius: Math.random() * 1.5,
                opacity: Math.random() * 0.5 + 0.1,
                speed: Math.random() * 0.5 + 0.5
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx * particle.speed;
            particle.y += particle.vy * particle.speed;
            
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            this.ctx.fillStyle = `rgba(255, 20, 147, ${particle.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ===== ГАЛЕРЕЯ (SIMPLE GRID) =====
class SimpleGallery {
    constructor() {
        this.modal = document.getElementById('imageModal');
        this.modalClose = document.querySelector('.modal-close');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.currentIndex = 0;
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Клик по элементам галереи
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => this.openModal(index));
        });

        // Закрытие модального окна
        this.modalClose.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });

        // Навигация клавиатурой
        document.addEventListener('keydown', (e) => {
            if (!this.modal.classList.contains('active')) return;
            
            if (e.key === 'ArrowLeft') this.previousImage();
            if (e.key === 'ArrowRight') this.nextImage();
            if (e.key === 'Escape') this.closeModal();
        });

        // Адаптивность при изменении ориентации экрана
        window.addEventListener('orientationchange', () => {
            this.adjustModalForOrientation();
        });

        window.addEventListener('resize', () => {
            if (this.modal.classList.contains('active')) {
                this.adjustModalForOrientation();
            }
        });
    }

    adjustModalForOrientation() {
        // Принудительная переоценка размеров при изменении ориентации
        const isPortrait = window.innerHeight > window.innerWidth;
        const modalContent = this.modal.querySelector('.modal-content');
        
        if (isPortrait) {
            modalContent.style.maxHeight = '85vh';
            modalContent.style.maxWidth = '90vw';
        } else {
            modalContent.style.maxHeight = '95vh';
            modalContent.style.maxWidth = '95vw';
        }
    }

    openModal(index) {
        this.currentIndex = index;
        const item = this.galleryItems[index];
        const modalImage = document.getElementById('modalImage');
        const modalVideo = document.getElementById('modalVideo');
        const modalInner = document.querySelector('.modal-inner');

        if (item.classList.contains('video-item')) {
            // Видео
            const sourceElement = item.querySelector('source');
            if (sourceElement) {
                const videoSrc = sourceElement.src;
                // Очищаем старые источники
                modalVideo.innerHTML = '';
                // Добавляем новый источник
                const newSource = document.createElement('source');
                newSource.src = videoSrc;
                newSource.type = 'video/mp4';
                modalVideo.appendChild(newSource);
                // Загружаем видео
                modalVideo.load();
            }
            modalVideo.style.display = 'block';
            modalImage.style.display = 'none';
        } else {
            // Фото
            const bgImage = item.style.backgroundImage.slice(5, -2);
            modalImage.src = bgImage || '';
            modalImage.style.display = 'block';
            modalVideo.style.display = 'none';
        }

        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Адаптивность при открытии
        this.adjustModalForOrientation();
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Останавливаем видео при закрытии
        const modalVideo = document.getElementById('modalVideo');
        if (modalVideo) {
            modalVideo.pause();
            modalVideo.currentTime = 0;
        }
    }

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.galleryItems.length;
        this.openModal(this.currentIndex);
    }

    previousImage() {
        this.currentIndex = (this.currentIndex - 1 + this.galleryItems.length) % this.galleryItems.length;
        this.openModal(this.currentIndex);
    }
}

// ===== ГЕРОЙ БАННЕР =====
// (Кнопка загрузки баннера убрана)

// ===== НАВИГАЦИЯ =====
class Navigation {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.hamburger.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
        });

        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.updateActiveLink(link);
            });
        });

        window.addEventListener('scroll', () => {
            this.updateActiveLinkOnScroll();
        });
    }

    updateActiveLink(clickedLink) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        clickedLink.classList.add('active');
    }

    updateActiveLinkOnScroll() {
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    // Создать эффект пыльцы
    new ParticleEffect('particleCanvas');
    
    // Инициализировать компоненты
    new SimpleGallery();
    new Navigation();
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});