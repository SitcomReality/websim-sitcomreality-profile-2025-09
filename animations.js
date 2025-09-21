export class AnimationController {
    constructor() {
        this.observers = new Map();
        this.initializeIntersectionObserver();
    }

    initializeIntersectionObserver() {
        this.intersectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateElement(entry.target);
                        this.intersectionObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '50px' }
        );
    }

    observeElement(element) {
        this.intersectionObserver.observe(element);
    }

    animateElement(element) {
        if (element.classList.contains('project-card')) {
            this.animateProjectCard(element);
        } else if (element.classList.contains('project-list-item')) {
            this.animateListItem(element);
        }
    }

    animateProjectCard(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        
        requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        });
    }

    animateListItem(item) {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        });
    }

    staggerAnimation(elements, delay = 100) {
        elements.forEach((element, index) => {
            setTimeout(() => {
                this.observeElement(element);
            }, index * delay);
        });
    }

    createSparkleEffect(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-effect';
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.color = 'var(--accent-cyan)';
        sparkle.style.fontSize = '20px';
        sparkle.style.zIndex = '1000';
        sparkle.innerHTML = '✨';
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: 'translate(0, -50px) scale(0)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).addEventListener('finish', () => {
            sparkle.remove();
        });
    }

    initializeHoverEffects() {
        document.addEventListener('mousemove', (e) => {
            if (Math.random() < 0.02 && e.target.classList.contains('project-card')) {
                this.createSparkleEffect(e.clientX, e.clientY);
            }
        });
    }
}

