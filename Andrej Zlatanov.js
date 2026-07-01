window.addEventListener('load', function() {
            var loader = document.getElementById('loader');
            var percent = loader.querySelector('.loader-percent');
            let p = 0;
            function animatePercent() {
                if (p < 100) {
                    p += Math.floor(Math.random() * 3) + 1; // slower increment
                    if (p > 100) p = 100;
                    percent.textContent = p + '%';
                    setTimeout(animatePercent, 60 + Math.random() * 60); // slower interval
                } else {
                    percent.textContent = '100%';
                    setTimeout(function(){ loader.style.opacity = '0'; loader.style.visibility = 'hidden'; }, 700);
                    setTimeout(function(){ loader.style.display = 'none'; document.querySelector('.menu-toggle').style.visibility = 'visible'; }, 1400);
                }
            }
            animatePercent();
        });
// CV button download animation
document.addEventListener('DOMContentLoaded', function() {
    const cvBtn = document.querySelector('.cv-btn');
    if (cvBtn) {
        cvBtn.addEventListener('click', function(e) {
            if (this.classList.contains('downloading') || this.classList.contains('downloaded')) {
                e.preventDefault();
                return;
            }
            const originalText = this.innerHTML;
            this.classList.add('downloading');
            this.innerHTML = '<i class="fas fa-spinner"></i> Симнувам...';
            
            setTimeout(() => {
                this.classList.remove('downloading');
                this.classList.add('downloaded');
                this.innerHTML = '<i class="fas fa-check"></i> Симнато';
                
                setTimeout(() => {
                    this.classList.remove('downloaded');
                    this.innerHTML = originalText;
                }, 3000);
            }, 2000);
        });
    }
});
// Custom smooth scroll for a more satisfying feel
function slowScrollTo(target, duration = 900) {
    const start = window.pageYOffset;
    const end = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.pageYOffset - 70;
    const distance = end - start;
    let startTime = null;
    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const run = start + distance * eased;
        window.scrollTo(0, run);
        if (progress < 1) requestAnimationFrame(animation);
    }
    requestAnimationFrame(animation);
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = link.getAttribute('href');
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                slowScrollTo(target, 1200);
            }
        });
    });
});
    document.addEventListener('DOMContentLoaded', function() {
        var cvBtn = document.querySelector('.cv-btn');
        if (cvBtn) {
            cvBtn.addEventListener('click', function(e) {
                var icon = cvBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-spinner fa-spin';
                    setTimeout(function() {
                        icon.className = 'fas fa-download';
                    }, 2000);
                }
            });
        }
        var menuToggle = document.querySelector('.menu-toggle');
        var navList = document.querySelector('.nav-list');
        if(menuToggle && navList) {
            menuToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                navList.classList.toggle('open');
                menuToggle.classList.toggle('open');
            });
            navList.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                    navList.classList.remove('open');
                });
            });
            document.addEventListener('click', function(e) {
                if (navList.classList.contains('open')) {
                    if (!e.target.closest('.nav-list') && e.target !== menuToggle) {
                        navList.classList.remove('open');
                    }
                }
            });
        }
    });
    document.addEventListener('DOMContentLoaded', function() {
            var sections = document.querySelectorAll('section');
            var isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
            sections.forEach(function(section) {
                section.classList.add('section-animate');
            });
            function revealSections() {
                var windowHeight = window.innerHeight;
                sections.forEach(function(section, i) {
                    if (section.classList.contains('visible')) return;
                    var sectionTop = section.getBoundingClientRect().top;
                    var threshold = isMobile ? 20 : 80;
                    if (sectionTop < windowHeight - threshold) {
                        section.classList.add('visible');
                    }
                });
            }
            window.addEventListener('scroll', revealSections, { passive: true });
            window.addEventListener('resize', revealSections, { passive: true });
            setTimeout(revealSections, 100);
        });
document.addEventListener('DOMContentLoaded', function() {
    const projects = [
        {
            img: 'GG.png',
            category: 'Game Testing & User Experience',
            name: 'Сива Зона',
            type: 'Game Tester & Organizer',
            desc: 'Сива Зона е интерактивна едукативна игра во која играчот донесува одлуки во различни животни ситуации поврзани со етика и корупција. Преку изборите што ги прави, играта ги прикажува последиците од одговорното и неодговорното однесување на интересен и поучен начин.',
            btn: 'https://sivazona.mk',
            quote: 'Great design and easy to customize!',
            author: '- Сива Зона',
            external: true
        },
        {
            img: 'Srekjni Shepi.png',
            category: 'Web Development',
            name: 'Среќни Шепи',
            type: 'Game Tester & Organizer',
            desc: 'Среќни Шепи е веб-страница за онлајн нарачка на храна, играчки, додатоци и други производи за домашни миленици. Платформата овозможува брзо и едноставно пребарување на производите, сигурно нарачување и достава до домашна адреса, со цел да им обезбеди квалитетна грижа на милениците и практично искуство за нивните сопственици.',
            btn: 'url(Proektna/index.html)',
            quote: 'Great design and easy to customize!',
            author: '- Среќни Шепи',
            external: true
        }
    ];
    let current = 0;
    const featuredContent = document.querySelector('.featured-content');
    const leftBtn = document.querySelector('.featured-arrow.left');
    const rightBtn = document.querySelector('.featured-arrow.right');
    const featuredSlider = document.querySelector('.featured-slider');
    const isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    // Mobile-only slider behavior: slide from sides and add swipe support
    if (isMobile && featuredContent) {
        featuredContent.innerHTML = '';
        featuredContent.style.position = 'relative';
        featuredContent.style.minHeight = '120px';
        featuredContent.style.transition = 'height 0.32s ease';
        function makeSlide(p) {
            const slide = document.createElement('div');
            slide.className = 'featured-slide';
            slide.innerHTML = `
                <div class="featured-image">
                    <img src="${p.img}" alt="Project Screenshot" />
                </div>
                <div class="featured-info">
                    <span class="featured-category">${p.category}</span>
                    <h3 class="featured-name">${p.name}</h3>
                    <div class="featured-type">${p.type}</div>
                    <p class="featured-desc">${p.desc}</p>
                    <a href="${p.btn}" class="featured-btn"${p.external ? ' target="_blank" rel="noopener"' : ''}>Види Повеќе</a>
                    <blockquote class="featured-quote">
                        ${p.quote}<br>
                        <span class="featured-author">${p.author}</span>
                    </blockquote>
                </div>
            `;
            return slide;
        }
        // initial slide
        let mobileIndex = 0;
        const first = makeSlide(projects[0]);
        featuredContent.appendChild(first);
        // force reflow then set container height to show the slide
        void first.offsetWidth;
        featuredContent.style.height = Math.max(120, Math.ceil(first.getBoundingClientRect().height)) + 'px';

        // Keep container height synced with active slide using ResizeObserver
        let activeSlideObserver = null;
        function observeActiveSlide(slide) {
            if (activeSlideObserver) activeSlideObserver.disconnect();
            try {
                activeSlideObserver = new ResizeObserver(() => {
                    if (!slide || !featuredContent) return;
                    void slide.offsetWidth;
                    featuredContent.style.height = Math.max(120, Math.ceil(slide.getBoundingClientRect().height)) + 'px';
                });
                activeSlideObserver.observe(slide);
            } catch (e) {
                // ResizeObserver may not be available; fallback to noop
            }
        }
        observeActiveSlide(first);

        function mobileUpdateProject(index, direction) {
            const oldSlide = featuredContent.querySelector('.featured-slide');
            const p = projects[index];
            const newSlide = makeSlide(p);
            const dir = direction === 'left' ? -1 : 1;
            newSlide.style.transform = `translateX(${dir * 100}%)`;
            newSlide.style.opacity = '0';
            featuredContent.appendChild(newSlide);
            // force reflow so measurements are accurate
            void newSlide.offsetWidth;
            const oldH = oldSlide ? Math.ceil(oldSlide.getBoundingClientRect().height) : 0;
            const newH = Math.ceil(newSlide.getBoundingClientRect().height);
            // set container height to max to avoid clipping during transition
            featuredContent.style.height = Math.max(oldH, newH, 120) + 'px';
            if (oldSlide) {
                oldSlide.style.transform = `translateX(${ -dir * 100 }%)`;
                oldSlide.style.opacity = '0';
            }
            newSlide.style.transform = 'translateX(0%)';
            newSlide.style.opacity = '1';
            // after transition, remove old slide and set container to new slide height
            setTimeout(() => {
                if (oldSlide && oldSlide.parentNode) oldSlide.parentNode.removeChild(oldSlide);
                featuredContent.style.height = newH + 'px';
                // observe new slide size changes
                observeActiveSlide(newSlide);
            }, 520);
        }
        if (leftBtn) leftBtn.addEventListener('click', function() { mobileIndex = (mobileIndex - 1 + projects.length) % projects.length; mobileUpdateProject(mobileIndex, 'left'); });
        if (rightBtn) rightBtn.addEventListener('click', function() { mobileIndex = (mobileIndex + 1) % projects.length; mobileUpdateProject(mobileIndex, 'right'); });

        // touch swipe
        let touchStartX = 0;
        featuredContent.addEventListener('touchstart', function(e){ touchStartX = e.changedTouches[0].screenX; }, {passive:true});
        featuredContent.addEventListener('touchend', function(e){
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchEndX - touchStartX;
            if (Math.abs(diff) > 40) {
                if (diff < 0) { mobileIndex = (mobileIndex + 1) % projects.length; mobileUpdateProject(mobileIndex, 'right'); }
                else { mobileIndex = (mobileIndex - 1 + projects.length) % projects.length; mobileUpdateProject(mobileIndex, 'left'); }
            }
        }, {passive:true});
        // recompute height on orientation change / resize and on scroll when slide is in view
        function recomputeIfVisible() {
            const cur = featuredContent.querySelector('.featured-slide');
            if (!cur) return;
            const rect = cur.getBoundingClientRect();
            // only adjust when the slide is (mostly) in view to avoid fighting page scroll
            if (rect.top < window.innerHeight && rect.bottom > 80) {
                void cur.offsetWidth;
                featuredContent.style.height = Math.max(120, Math.ceil(rect.height)) + 'px';
            }
        }
        let resizeTimeout = null;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(recomputeIfVisible, 120);
        });
        // on page scroll, adjust height when slide is in view
        let scrollTimeout = null;
        window.addEventListener('scroll', function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(recomputeIfVisible, 200);
        }, {passive: true});
        // skip desktop handlers
        return;
    }
    function updateProject(index, direction) {
        if (!featuredContent) return;
        // Rotating box animation
        featuredContent.style.transition = 'opacity 0.32s, transform 0.42s cubic-bezier(.4,2,.3,.7)';
        featuredContent.style.opacity = '0';
        featuredContent.style.transform = direction === 'left'
          ? 'rotateY(-90deg) scale(0.92)'
          : 'rotateY(90deg) scale(0.92)';
        setTimeout(function() {
            const p = projects[index];
            featuredContent.innerHTML = `
                <div class="featured-image">
                    <img src="${p.img}" alt="Project Screenshot" />
                </div>
                <div class="featured-info">
                    <span class="featured-category">${p.category}</span>
                    <h3 class="featured-name">${p.name}</h3>
                    <div class="featured-type">${p.type}</div>
                    <p class="featured-desc">${p.desc}</p>
                    <a href="${p.btn}" class="featured-btn"${p.external ? ' target="_blank" rel="noopener"' : ''}>Види Повеќе</a>
                    <blockquote class="featured-quote">
                        ${p.quote}<br>
                        <span class="featured-author">${p.author}</span>
                    </blockquote>
                </div>
            `;
            featuredContent.style.transition = 'opacity 0.62s, transform 0.82s cubic-bezier(.4,2,.3,.7)';
            featuredContent.style.opacity = '1';
            featuredContent.style.transform = 'rotateY(0deg) scale(1)';
        }, 320);
    }
    // Show first JS slide on page load
    if (featuredContent) {
        const p = projects[0];
        featuredContent.innerHTML = `
            <div class="featured-image">
                <img src="${p.img}" alt="Project Screenshot" />
            </div>
            <div class="featured-info">
                <span class="featured-category">${p.category}</span>
                <h3 class="featured-name">${p.name}</h3>
                <div class="featured-type">${p.type}</div>
                <p class="featured-desc">${p.desc}</p>
                <a href="${p.btn}" class="featured-btn"${p.external ? ' target="_blank" rel="noopener"' : ''}>Види Повеќе</a>
                <blockquote class="featured-quote">
                    ${p.quote}<br>
                    <span class="featured-author">${p.author}</span>
                </blockquote>
            </div>
        `;
    }
    if (leftBtn && rightBtn && featuredContent) {
        leftBtn.addEventListener('click', function() {
            current = (current - 1 + projects.length) % projects.length;
            updateProject(current, 'left');
        });
        rightBtn.addEventListener('click', function() {
            current = (current + 1) % projects.length;
            updateProject(current, 'right');
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    var heroImage = document.querySelector('.hero-image');
    var heroImg = heroImage ? heroImage.querySelector('img') : null;
    if (heroImage && heroImg) {
        let zoomSpot = document.createElement('div');
        zoomSpot.className = 'zoom-spot';
        heroImage.appendChild(zoomSpot);
        heroImage.addEventListener('mousemove', function(e) {
            const rect = heroImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            zoomSpot.style.left = x + 'px';
            zoomSpot.style.top = y + 'px';
            zoomSpot.style.display = 'block';
            // Calculate distance from pointer to center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
            if (dist < 10) {
                heroImg.style.transform = 'scale(1.13)';
                zoomSpot.style.opacity = '0.9';
            } else {
                heroImg.style.transform = 'scale(1)';
                zoomSpot.style.opacity = '0.7';
            }
        });
        heroImage.addEventListener('mouseleave', function() {
            heroImg.style.transform = 'scale(1)';
            zoomSpot.style.display = 'none';
        });
    }
});
// Animate technical skill bars and professional circles on scroll
function animateSkillsSection() {
  const section = document.querySelector('.skills-overview-section');
  if (!section) return;
  // Animate technical skill bars
  const bars = section.querySelectorAll('.bar-fill');
  const percents = section.querySelectorAll('.bar-percent');
  bars.forEach((bar, i) => {
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.transition = 'width 1.2s cubic-bezier(.77,0,.18,1)';
      bar.style.width = percents[i].textContent;
    }, 200 + i * 150);
  });

  // Animate professional skill circles
  const circles = section.querySelectorAll('.prof-skill-circle svg circle:nth-child(2)');
  const skillCards = section.querySelectorAll('.prof-skill-circle');
  const finalOffsets = [12.56, 112.04, 35.17, 100.48];
  circles.forEach((circle, i) => {
    circle.setAttribute('stroke-dasharray', '251.2');
    circle.setAttribute('stroke-dashoffset', '251.2'); // Start at 0%
    setTimeout(() => {
      circle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1)';
      circle.setAttribute('stroke-dashoffset', finalOffsets[i]);
    }, 400 + i * 200);
  });
  skillCards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, 300 + i * 140);
  });
}

function isSectionInView(section) {
  const rect = section.getBoundingClientRect();
  return rect.top < window.innerHeight - 100 && rect.bottom > 100;
}

let skillsAnimated = false;
window.addEventListener('scroll', function() {
  const section = document.querySelector('.skills-overview-section');
  if (!section) return;
  if (!skillsAnimated && isSectionInView(section)) {
    animateSkillsSection();
    skillsAnimated = true;
  }
});

// Scroll to top on page load
document.addEventListener('DOMContentLoaded', function() {
    window.scrollTo(0, 0);
});

// Contact form submit animation
const contactForm = document.querySelector('.contact-form');
const submitBtn = document.querySelector('.contact-form button[type="submit"]');
if (submitBtn) {
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault(); // Always prevent default
    
    const originalText = submitBtn.textContent;
    
    // Change to sending state
    submitBtn.textContent = 'Sending...';
    submitBtn.style.background = '#ffa500'; // Orange
    submitBtn.disabled = true;
    
    // Simulate sending delay
    setTimeout(function() {
      // Change to sent state
      submitBtn.textContent = '✓ Sent!';
      submitBtn.style.background = '#28a745'; // Green
      submitBtn.style.color = '#fff';
      
      // Reset after 3 seconds
      setTimeout(function() {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
        // Clear form
        contactForm.reset();
      }, 3000);
    }, 2000);
  });
}