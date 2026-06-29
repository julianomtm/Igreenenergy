document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Lenis Smooth Scroll Initializer
    // ==========================================================================
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
        smoothWheel: true,
        touchMultiplier: 2
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Bind scroll links to Lenis for seamless scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                lenis.scrollTo(target, {
                    offset: -80 // Offset for sticky header
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const menuToggle = document.getElementById('menuToggle');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });


    // ==========================================================================
    // 2. Header Scroll Effect
    // ==========================================================================
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately in case page loads scrolled down


    // ==========================================================================
    // 3. Mobile Menu Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Animate menu burger bars
            const bars = menuToggle.querySelectorAll('.bar');
            if (menuToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }


    // ==========================================================================
    // 4. Interactive Youtube Embed Video Placeholder
    // ==========================================================================
    const videoPlaceholder = document.getElementById('youtube-video-placeholder');
    
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', () => {
            // ID de vídeo explicativo público sobre energia solar por assinatura iGreen
            // Podemos usar um vídeo explicativo real ou deixar o placeholder pronto.
            const youtubeVideoId = 'Ma8QN7x_d-E'; // Substitua pelo seu ID real
            
            videoPlaceholder.innerHTML = `
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0" 
                    title="iGreen Energy - Assinatura Solar" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowfullscreen
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;">
                </iframe>
            `;
            // Remove border radius constraints to display the video neatly
            videoPlaceholder.style.backgroundImage = 'none';
        });
    }


    // ==========================================================================
    // 5. Interactive Savings Simulator
    // ==========================================================================
    const billRange = document.getElementById('bill-range');
    const billDisplay = document.getElementById('bill-display');
    const compOriginal = document.getElementById('comp-original');
    const compDiscounted = document.getElementById('comp-discounted');
    const savingsAnnual = document.getElementById('savings-annual');
    const treesSaved = document.getElementById('trees-saved');
    
    if (billRange) {
        const updateSimulator = () => {
            const billValue = parseFloat(billRange.value);
            
            // Format currency in Pt-BR
            const formatCurrency = (val) => {
                return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            };
            
            // iGreen guarantees up to 15% discount on energy tariff.
            // Let's assume an average total bill reduction of 12% to be conservative and realistic
            const discountPercent = 0.12; 
            const discountedValue = billValue * (1 - discountPercent);
            const monthlySavings = billValue - discountedValue;
            const annualSavingsValue = monthlySavings * 12;
            
            // Environmental impact: 1 tree planted per R$ 150 saved annually
            const treesValue = Math.max(1, Math.round(annualSavingsValue / 150));
            
            // Update UI elements
            billDisplay.textContent = `R$ ${billValue}`;
            compOriginal.textContent = formatCurrency(billValue);
            compDiscounted.textContent = formatCurrency(discountedValue);
            savingsAnnual.textContent = formatCurrency(annualSavingsValue);
            treesSaved.textContent = `Equivale a ${treesValue} ${treesValue === 1 ? 'árvore plantada' : 'árvores plantadas'} por ano`;
        };
        
        billRange.addEventListener('input', updateSimulator);
        updateSimulator(); // Initial run to sync values
    }


    // ==========================================================================
    // 6. FAQ Accordion Lógica
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items (optional, but clean)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
            
            // Toggle current FAQ item
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    // ==========================================================================
    // 7. Form Submission Handler (Simulated Lead Capture)
    // ==========================================================================
    const leadForm = document.getElementById('simulated-lead-form');
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract values
            const name = document.getElementById('name').value;
            const whatsapp = document.getElementById('whatsapp').value;
            const email = document.getElementById('email').value;
            const billValue = document.getElementById('bill-value').value;
            const accountType = document.getElementById('account-type').value;
            
            // Simulated submission animation
            const submitBtn = leadForm.querySelector('.btn-submit-form');
            const originalBtnHtml = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.8';
            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i><span>Processando análise...</span>`;
            
            setTimeout(() => {
                // Show beautiful modal or feedback
                const formCard = document.querySelector('.form-card');
                formCard.style.transition = 'all 0.5s ease';
                formCard.innerHTML = `
                    <div style="text-align: center; padding: 40px 0; color: #f8fafc; display: flex; flex-direction: column; gap: 20px; align-items: center;">
                        <div style="width: 72px; height: 72px; background-color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 0 20px var(--primary-glow); animation: scaleIn 0.5s ease forwards;">
                            <i class="fas fa-check"></i>
                        </div>
                        <h3 style="font-size: 24px; font-family: var(--font-poppins);">Análise Iniciada!</h3>
                        <p style="font-size: 14px; color: var(--text-muted-light); line-height: 1.6;">
                            Olá, <strong>${name}</strong>! Recebemos sua simulação para conta <strong>${accountType === 'Comercial (CNPJ)' ? 'Comercial' : 'Residencial'}</strong>.
                        </p>
                        <p style="font-size: 14px; color: var(--text-muted-light); line-height: 1.6;">
                            Enviamos um demonstrativo detalhado de economia para o seu WhatsApp <strong>${whatsapp}</strong>. Fique atento!
                        </p>
                        <button onclick="window.location.reload();" class="btn" style="background-color: transparent; border: 1px solid var(--primary); color: var(--primary); font-size: 13px; padding: 8px 16px; margin-top: 10px;">
                            Simular Novamente
                        </button>
                    </div>
                `;
            }, 1800);
        });
    }

    // Input Mask for WhatsApp
    const phoneInput = document.getElementById('whatsapp');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }


    // ==========================================================================
    // 8. Custom Lightweight Scroll-triggered Animation (Intersection Observer)
    // ==========================================================================
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    observer.unobserve(entry.target); // Animates only once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
        });
        
        animatedElements.forEach(el => {
            animationObserver.observe(el);
        });
    } else {
        // Fallback: animate all immediately if browser doesn't support Observer
        animatedElements.forEach(el => {
            el.classList.add('aos-animate');
        });
    }

});
