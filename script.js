// Script para interatividade da landing page

document.addEventListener("DOMContentLoaded", function () {
  // Registrar ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Animações GSAP com ScrollTrigger
  initGSAPAnimations();

  // Função para inicializar todas as animações GSAP
  function initGSAPAnimations() {
    // Configurar GSAP para melhor performance
    gsap.set("body", { autoAlpha: 1 });

    // Otimizações de performance
    gsap.config({
      force3D: true,
      trialWarn: false,
    });

    // Verificar se é dispositivo móvel para ajustar animações
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      // Reduzir intensidade das animações em dispositivos móveis
      gsap.globalTimeline.timeScale(0.8);
    }

    // Verificar preferência de movimento reduzido (acessibilidade)
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      console.log("Reduced motion enabled - skipping GSAP animations");
      return; // Não executar as animações
    }

    // Animação inicial do Hero
    animateHeroSection();

    // Animações de scroll-reveal para seções
    animateSections();

    // Animações para elementos específicos
    animateCards();
    animateChatBubbles();
    animateTrustItems();
    animateFinalCTA();

    // Efeitos parallax sutis
    addParallaxEffects();

    // Animações de hover e interatividade
    addHoverEffects();
  }

  function animateHeroSection() {
    // Timeline para animação do hero
    const heroTl = gsap.timeline();

    heroTl
      .from(".hero-content h1", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
      .from(
        ".hero-subtitle",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .from(
        ".cta-button.primary",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .from(
        ".trust-indicators",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .from(
        ".hero-image",
        {
          x: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.8"
      );
  }

  function animateSections() {
    // Animações mais básicas usando set/to para garantir visibilidade
    gsap.set(
      [
        ".why-bruna h2",
        ".how-it-works h2",
        ".safety-trust h2",
        ".final-cta h2",
      ],
      {
        opacity: 0,
        y: 40,
      }
    );

    gsap.to(".why-bruna h2", {
      scrollTrigger: {
        trigger: ".why-bruna",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.to(".how-it-works h2", {
      scrollTrigger: {
        trigger: ".how-it-works",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.to(".safety-trust h2", {
      scrollTrigger: {
        trigger: ".safety-trust",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.to(".final-cta h2", {
      scrollTrigger: {
        trigger: ".final-cta",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }

  function animateCards() {
    gsap.set(".card", {
      opacity: 0,
      y: 60,
    });

    gsap.to(".card", {
      scrollTrigger: {
        trigger: ".cards-grid",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });
  }

  function animateChatBubbles() {
    gsap.set(".chat-bubble", {
      opacity: 0,
      x: (index) => (index % 2 === 0 ? -50 : 50),
    });

    gsap.to(".chat-bubble", {
      scrollTrigger: {
        trigger: ".chat-simulation",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      x: 0,
      duration: 0.8,
      stagger: 0.3,
      ease: "power3.out",
    });
  }

  function animateTrustItems() {
    gsap.set(".check-item", {
      opacity: 0,
      x: -40,
    });

    gsap.to(".check-item", {
      scrollTrigger: {
        trigger: ".checks-list",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      x: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out",
    });
  }

  function animateFinalCTA() {
    gsap.set(".benefit-item", {
      opacity: 0,
      x: -30,
    });

    gsap.set(".final-cta .cta-button.large", {
      opacity: 0,
      y: 40,
    });

    gsap.to(".benefit-item", {
      scrollTrigger: {
        trigger: ".benefits-checklist",
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      x: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
    });

    gsap.to(".final-cta .cta-button.large", {
      scrollTrigger: {
        trigger: ".final-cta .cta-button.large",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.3,
    });
  }

  function addParallaxEffects() {
    // Efeito parallax sutil na imagem do hero
    gsap.to(".hero-image", {
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      y: -30,
      ease: "none",
    });

    // Efeito parallax nos cards
    gsap.to(".card", {
      scrollTrigger: {
        trigger: ".why-bruna",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
      },
      y: (index) => Math.sin(index * 0.5) * 20,
      ease: "none",
    });

    // Movimento sutil nos ícones dos cards
    gsap.to(".card-icon", {
      scrollTrigger: {
        trigger: ".cards-grid",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      rotation: 5,
      ease: "none",
    });

    // Efeitos parallax mantidos apenas nos elementos específicos
  }

  function addHoverEffects() {
    // Animação de hover para cards
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.to(card.querySelector(".card-icon"), {
          scale: 1.2,
          rotation: 5,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        });
        gsap.to(card.querySelector(".card-icon"), {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });

    // Animação de hover para botões CTA
    document.querySelectorAll(".cta-button").forEach((button) => {
      button.addEventListener("mouseenter", () => {
        gsap.to(button, {
          scale: 1.05,
          duration: 0.2,
          ease: "power2.out",
        });
      });

      button.addEventListener("mouseleave", () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      });
    });

    // Animação de entrada sequencial para chat bubbles quando a seção aparece
    animateChatBubblesOnScroll();

    // Animação para links de navegação
    document.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("mouseenter", () => {
        gsap.to(link, {
          scale: 1.1,
          duration: 0.2,
          ease: "power2.out",
        });
      });

      link.addEventListener("mouseleave", () => {
        gsap.to(link, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      });
    });
  }

  // Smooth scroll para links de navegação
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Animações agora são controladas pelo GSAP ScrollTrigger (implementadas acima)

  // Header transparente no topo, sólido ao rolar (apenas mobile)
  const header = document.querySelector(".header");
  const whyBrunaSection = document.querySelector(".why-bruna");
  const heroSection = document.querySelector(".hero");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;

    // Apenas aplicar em dispositivos móveis
    if (window.innerWidth >= 768) {
      // Em desktop, manter comportamento normal
      if (currentScrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
      header.classList.remove("olive-theme");
      return;
    }

    // Em mobile: verificar se passou da seção hero (home)
    const heroRect = heroSection.getBoundingClientRect();
    const heroBottom = heroRect.bottom;

    if (currentScrollY >= heroBottom - header.offsetHeight) {
      // Passou da seção hero, aplicar tema olive
      header.classList.add("olive-theme");
      header.classList.remove("scrolled");
    } else {
      // Ainda na seção hero, manter comportamento normal
      header.classList.remove("olive-theme");

      if (currentScrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    lastScrollY = currentScrollY;
  });

  // Botões CTA com efeito de loading
  const ctaButtons = document.querySelectorAll(".cta-button");

  ctaButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Simular loading state
      const originalText = this.innerHTML;
      this.innerHTML = "⏳ Processando...";
      this.disabled = true;

      setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;

        // Simular sucesso
        showSuccessMessage();
      }, 2000);
    });
  });

  function showSuccessMessage() {
    // Criar mensagem de sucesso temporária
    const successMessage = document.createElement("div");
    successMessage.className = "success-message";
    successMessage.innerHTML =
      "✅ Consulta agendada com sucesso! Entraremos em contato em breve.";
    successMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4A5D4E;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;

    document.body.appendChild(successMessage);

    setTimeout(() => {
      successMessage.style.animation = "slideOut 0.3s ease";
      setTimeout(() => {
        document.body.removeChild(successMessage);
      }, 300);
    }, 4000);
  }

  // Adicionar estilos CSS para header scrolled, olive-theme e outros efeitos
  const style = document.createElement("style");
  style.textContent = `
        .header.scrolled {
            background-color: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .header.olive-theme {
            background-color: var(--olive);
            border-bottom: 1px solid var(--olive-dark);
            transition: background-color 0.5s ease, border-bottom-color 0.5s ease;
        }

        .header.olive-theme .nav a {
            color: var(--white);
            transition: color 0.4s ease 0.1s;
        }

        .header.olive-theme .nav-logo {
            background: var(--white);
            color: var(--olive);
            transition: background-color 0.4s ease 0.2s, color 0.4s ease 0.3s;
        }

        .header.olive-theme .logo-svg {
            filter: brightness(0) invert(1);
            transition: filter 0.4s ease 0.4s;
        }

        /* Transições suaves de volta ao normal */
        .header:not(.olive-theme) {
            transition: background-color 0.5s ease, border-bottom-color 0.5s ease;
        }

        .header:not(.olive-theme) .nav a {
            transition: color 0.4s ease;
        }

        .header:not(.olive-theme) .nav-logo {
            transition: background-color 0.4s ease, color 0.4s ease;
        }

        .header:not(.olive-theme) .logo-svg {
            transition: filter 0.4s ease;
        }

        .cta-button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
            transform: none !important;
        }

        /* Hover effects melhorados */
        .card:hover .card-icon {
            transform: scale(1.1);
        }

        .card-icon {
            transition: transform 0.3s ease;
        }

        /* Animações GSAP não precisam de keyframes manuais */
    `;
  document.head.appendChild(style);

  // Lazy loading para imagens (se houver)
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));

  // Back to Top Button functionality
  initBackToTop();
});

function animateChatBubblesOnScroll() {
  // Configurar estado inicial dos chat bubbles
  gsap.set(".chat-bubble", {
    opacity: 0,
    y: 30,
    scale: 0.9,
  });

  // Animação sequencial quando a seção entra na viewport
  gsap.to(".chat-bubble", {
    scrollTrigger: {
      trigger: ".chat-simulation",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.6,
    stagger: 0.3,
    ease: "power2.out",
  });

  // Efeito de hover para chat bubbles
  document.querySelectorAll(".chat-bubble").forEach((bubble) => {
    bubble.addEventListener("mouseenter", () => {
      gsap.to(bubble, {
        y: -12,
        scale: 1.05,
        rotation: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    bubble.addEventListener("mouseleave", () => {
      gsap.to(bubble, {
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}

function initBackToTop() {
  const backToTopButton = document.getElementById("back-to-top");
  const header = document.querySelector(".header");
  const whyBrunaSection = document.querySelector(".why-bruna");

  if (!backToTopButton || !header || !whyBrunaSection) return;

  // Function to check if we should show the back-to-top button
  function checkBackToTopVisibility() {
    // Only show on mobile devices
    if (window.innerWidth > 768) {
      backToTopButton.classList.remove("show");
      return;
    }

    const headerRect = header.getBoundingClientRect();
    const whyBrunaRect = whyBrunaSection.getBoundingClientRect();

    // Show button when header touches or passes the why-bruna section
    const headerBottom = headerRect.bottom;
    const whyBrunaTop = whyBrunaRect.top;

    if (headerBottom >= whyBrunaTop) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }

  // Add scroll event listener
  window.addEventListener("scroll", checkBackToTopVisibility);

  // Add resize event listener to handle mobile/desktop transitions
  window.addEventListener("resize", checkBackToTopVisibility);

  // Add click event listener to scroll to top
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Initial check
  checkBackToTopVisibility();
}
