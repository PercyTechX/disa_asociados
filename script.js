// DISA Asociados - JavaScript

// Variables globales
let currentServicioIndex = 0;
let serviciosData = [];
let serviciosExpandidos = false;
let currentTestimonioIndex = 0;
let currentHeroIndex = 0;
let heroSlides = [];
let heroInterval;

// Datos de servicios
const serviciosInfo = [
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>`,
        title: "Contabilidad General",
        description: "Llevamos la contabilidad completa de su empresa, incluyendo libros contables, balances y estados financieros.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
        title: "Declaraciones de Impuestos",
        description: "Preparamos y presentamos todas sus declaraciones de impuestos de manera oportuna y precisa.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path></svg>`,
        title: "Asesoría Financiera",
        description: "Brindamos asesoría en planificación financiera, presupuestos y análisis de costos para optimizar sus recursos.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>`,
        title: "Derecho Corporativo",
        description: "Asesoría legal para constitución de empresas, contratos comerciales y asuntos corporativos.",
        color: "bg-disa-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>`,
        title: "Derecho Laboral",
        description: "Asesoría en relaciones laborales, contratos de trabajo y resolución de conflictos laborales.",
        color: "bg-disa-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>`,
        title: "Derecho Tributario",
        description: "Defensa en procedimientos tributarios, recursos y asesoría en cumplimiento de obligaciones fiscales.",
        color: "bg-disa-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>`,
        title: "Auditoría Interna",
        description: "Realizamos auditorías internas para evaluar la eficiencia de los procesos y controles internos de su empresa.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
        title: "Consultoría Empresarial",
        description: "Asesoría estratégica para optimizar procesos, mejorar la rentabilidad y tomar decisiones empresariales informadas.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>`,
        title: "Derecho Inmobiliario",
        description: "Asesoría legal especializada en transacciones inmobiliarias, contratos de compraventa y arrendamiento.",
        color: "bg-disa-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path></svg>`,
        title: "Derecho de Familia",
        description: "Asesoría en divorcios, pensiones alimentarias, custodia de menores y otros asuntos de derecho familiar.",
        color: "bg-disa-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6"></path></svg>`,
        title: "Gestión de Nóminas",
        description: "Administración completa de nóminas, cálculo de beneficios sociales y cumplimiento de obligaciones laborales.",
        color: "bg-disa-light-blue"
    },
    {
        icon: `<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>`,
        title: "Derecho Penal",
        description: "Defensa penal especializada, asesoría en procedimientos penales y representación legal en casos criminales.",
        color: "bg-disa-blue"
    }
];

// Funciones del carrusel Hero
function initHeroCarousel() {
    heroSlides = document.querySelectorAll('.hero-slide');
    
    if (heroSlides.length <= 1) return; // Si solo hay una imagen, no hacer nada
    
    // Iniciar la primera imagen
    heroSlides[0].classList.add('active');
    
    // Cambiar imagen cada 5 segundos
    heroInterval = setInterval(() => {
        nextHeroSlide();
    }, 5000);
}

function nextHeroSlide() {
    // Remover clase active de la imagen actual
    heroSlides[currentHeroIndex].classList.remove('active');
    
    // Calcular siguiente índice
    currentHeroIndex = (currentHeroIndex + 1) % heroSlides.length;
    
    // Agregar clase active a la siguiente imagen
    heroSlides[currentHeroIndex].classList.add('active');
}

// Funciones del menú móvil
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Funciones del toggle de servicios
function initServicesToggle() {
    const toggleServicios = document.getElementById('toggle-servicios');
    const serviciosAdicionales = ['servicio-7', 'servicio-8', 'servicio-9', 'servicio-10', 'servicio-11', 'servicio-12'];
    
    if (toggleServicios) {
        toggleServicios.addEventListener('click', () => {
            serviciosExpandidos = !serviciosExpandidos;
            
            serviciosAdicionales.forEach(id => {
                const elemento = document.getElementById(id);
                if (elemento) {
                    if (serviciosExpandidos) {
                        elemento.classList.remove('hidden');
                    } else {
                        elemento.classList.add('hidden');
                    }
                }
            });
            
            toggleServicios.textContent = serviciosExpandidos ? 'Ver menos servicios' : 'Ver más servicios';
            
            // Actualizar carrusel móvil
            updateMobileCarousel();
        });
    }
}

// Funciones del carrusel móvil de servicios
function updateMobileCarousel() {
    const carousel = document.getElementById('servicios-mobile-carousel');
    const dotsContainer = document.getElementById('servicios-dots');
    
    if (!carousel) return;
    
    // Determinar qué servicios mostrar
    serviciosData = serviciosExpandidos ? serviciosInfo : serviciosInfo.slice(0, 6);
    
    // Limpiar carrusel
    carousel.innerHTML = '';
    if (dotsContainer) dotsContainer.innerHTML = '';
    
    // Crear slides
    serviciosData.forEach((servicio, index) => {
        const slide = document.createElement('div');
        slide.className = 'w-full flex-shrink-0 px-4';
        slide.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-lg">
                <div class="w-16 h-16 ${servicio.color} rounded-lg flex items-center justify-center mb-4 mx-auto">
                    ${servicio.icon}
                </div>
                <h3 class="text-xl font-semibold text-disa-blue mb-3 text-center">${servicio.title}</h3>
                <p class="text-gray-600 text-center">${servicio.description}</p>
            </div>
        `;
        carousel.appendChild(slide);
        
        // Crear dot
        if (dotsContainer) {
            const dot = document.createElement('button');
            dot.className = `w-3 h-3 rounded-full transition-colors duration-300 ${index === 0 ? 'bg-disa-blue' : 'bg-gray-300'}`;
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        }
    });
    
    currentServicioIndex = 0;
    updateCarouselPosition();
}

function updateCarouselPosition() {
    const carousel = document.getElementById('servicios-mobile-carousel');
    const dots = document.querySelectorAll('#servicios-dots button');
    
    if (carousel) {
        carousel.style.transform = `translateX(-${currentServicioIndex * 100}%)`;
    }
    
    dots.forEach((dot, index) => {
        dot.className = `w-3 h-3 rounded-full transition-colors duration-300 ${index === currentServicioIndex ? 'bg-disa-blue' : 'bg-gray-300'}`;
    });
}

function goToSlide(index) {
    currentServicioIndex = index;
    updateCarouselPosition();
}

function nextSlide() {
    currentServicioIndex = (currentServicioIndex + 1) % serviciosData.length;
    updateCarouselPosition();
}

function prevSlide() {
    currentServicioIndex = (currentServicioIndex - 1 + serviciosData.length) % serviciosData.length;
    updateCarouselPosition();
}

// Auto-play del carrusel de servicios
let carouselInterval;

function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000); // Cambiar cada 5 segundos
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

// Funciones de navegación suave
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// Funciones del formulario de contacto
function initContactForm() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener los datos del formulario
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const servicio = document.getElementById('servicio').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Crear el mensaje para WhatsApp
            let mensajeWhatsApp = `¡Hola! Me interesa contactar con DISA Asociados.\n\n`;
            mensajeWhatsApp += `*Datos de contacto:*\n`;
            mensajeWhatsApp += `• Nombre: ${nombre}\n`;
            mensajeWhatsApp += `• Email: ${email}\n`;
            if (telefono) mensajeWhatsApp += `• Teléfono: ${telefono}\n`;
            if (servicio) mensajeWhatsApp += `• Servicio de interés: ${servicio}\n`;
            mensajeWhatsApp += `• Mensaje: ${mensaje}\n\n`;
            mensajeWhatsApp += `Espero su respuesta. ¡Gracias!`;
            
            // Codificar el mensaje para URL
            const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);
            
            // Número de WhatsApp
            const numeroWhatsApp = '51965430974';
            
            // Crear la URL de WhatsApp
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
            
            // Abrir WhatsApp en una nueva ventana
            window.open(urlWhatsApp, '_blank');
            
            // Limpiar el formulario
            this.reset();
        });
    }
}

// Funciones del header con scroll
function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.classList.add('bg-white', 'shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
    });
}

// Inicialización principal
function init() {
    // Inicializar componentes
    initHeroCarousel();
    initMobileMenu();
    initServicesToggle();
    initSmoothScrolling();
    initContactForm();
    initHeaderScroll();
    
    // Inicializar carrusel móvil
    updateMobileCarousel();
    
    // Pausar carrusel al hacer hover
    const serviciosCarousel = document.getElementById('servicios-mobile-carousel');
    if (serviciosCarousel) {
        serviciosCarousel.addEventListener('mouseenter', stopCarousel);
        serviciosCarousel.addEventListener('mouseleave', startCarousel);
    }
    
    // Iniciar auto-play
    startCarousel();
    
    // Event listeners para navegación del carrusel
    const nextBtn = document.getElementById('next-servicio');
    const prevBtn = document.getElementById('prev-servicio');
    
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
}

// Variables globales para testimonios móviles
let testimonioActual = 1;

// Función para mostrar un testimonio específico
function mostrarTestimonio(numero) {
    // Ocultar todos los testimonios
    document.getElementById('testimonio-1').classList.add('hidden');
    document.getElementById('testimonio-2').classList.add('hidden');
    document.getElementById('testimonio-3').classList.add('hidden');
    
    // Mostrar el testimonio seleccionado
    document.getElementById('testimonio-' + numero).classList.remove('hidden');
    
    // Actualizar dots
    const dots = document.querySelectorAll('.flex.justify-center.mt-6 button');
    dots.forEach((dot, index) => {
        if (index === numero - 1) {
            dot.className = 'w-3 h-3 rounded-full bg-disa-blue transition-colors duration-300';
        } else {
            dot.className = 'w-3 h-3 rounded-full bg-gray-300 transition-colors duration-300';
        }
    });
    
    testimonioActual = numero;
}

// Función para ir al testimonio anterior
function testimonioAnterior() {
    if (testimonioActual === 1) {
        mostrarTestimonio(3);
    } else {
        mostrarTestimonio(testimonioActual - 1);
    }
}

// Función para ir al testimonio siguiente
function testimonioSiguiente() {
    if (testimonioActual === 3) {
        mostrarTestimonio(1);
    } else {
        mostrarTestimonio(testimonioActual + 1);
    }
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, inicializando...');
    init();
});
