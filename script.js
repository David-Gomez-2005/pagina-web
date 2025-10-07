t
document.addEventListener('DOMContentLoaded', function() {
    console.log('EuroRent website loaded successfully!');
    
    
    initNavigation();
    initPropertyFilters();
    initContactForm();
    initScrollAnimations();
    initPropertyModals();
});

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        } else {
            navbar.style.background = 'rgba(16, 13, 13, 0.95)';
        }
    });
}


function initPropertyFilters() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const propertyCards = document.querySelectorAll('.property-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
        
        
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            
            propertyCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');
                
                setTimeout(() => {
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }, index * 100);
            });
        });
    });
}


function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        const formData = {
            nombre: document.getElementById('nombre').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            propiedad: document.getElementById('propiedad').value,
            mensaje: document.getElementById('mensaje').value
        };
        
        
        if (!validateForm(formData)) {
            return;
        }
        
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            
            showNotification('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
            
            
            contactForm.reset();
            
            
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 2000);
    });
}


function validateForm(data) {
    const errors = [];
    
    if (!data.nombre.trim()) {
        errors.push('El nombre es requerido');
    }
    
    if (!data.email.trim()) {
        errors.push('El email es requerido');
    } else if (!isValidEmail(data.email)) {
        errors.push('El email no es válido');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function showNotification(message, type = 'info  ') {
    
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'info'}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        max-width: 400px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.5s ease;
    `;
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
            <div>${message}</div>
            <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(notification)
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => notification.remove(), 500);
        }
    }, 5000);
}


function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => observer.observe(element));
}


function initPropertyModals() {
    
    const propertyData = {
        'villa-mediterranea': {
            title: 'Villa Mediterránea',
            price: '€8,000/mes',
            images: [
                'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Espectacular villa con vistas panorámicas al mar Mediterráneo. Esta propiedad única combina el lujo moderno con el encanto tradicional mediterráneo.',
            features: [
                '5 Habitaciones con baño privado',
                '4 Baños completos',
                '3 Plazas de garaje',
                'Piscina infinita con vista al mar',
                'Jardín privado de 2,000 m²',
                'Terraza con área de barbacoa',
                'Sistema de domótica',
                'Aire acondicionado central'
            ],
            amenities: [
                'Servicio de limpieza incluido',
                'Jardinero y mantenimiento de piscina',
                'Seguridad 24/7',
                'Acceso privado a la playa',
                'Chef privado disponible',
                'Servicio de lavandería'
            ]
        },
        'mansion-moderna': {
            title: 'Mansión Moderna',
            price: '€12,000/mes',
            images: [
                'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Arquitectura contemporánea de vanguardia con tecnología inteligente integrada y acabados de la más alta calidad.',
            features: [
                '6 Habitaciones master',
                '5 Baños de lujo',
                '4 Plazas de garaje',
                'Home theater privado',
                'Gimnasio completamente equipado',
                'Oficina con vista panorámica',
                'Bodega climatizada',
                'Piscina climatizada'
            ],
            amenities: [
                'Sistema domótico completo',
                'Seguridad biométrica',
                'Ascensor privado',
                'Helipuerto',
                'Spa privado',
                'Servicio de conserjería 24/7'
            ]
        },
        'casa-colonial': {
            title: 'Casa Colonial',
            price: '€6,500/mes',
            images: [
                'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Elegante mansión de estilo colonial con jardines manicurados y espacios amplios que respiran historia y distinción.',
            features: [
                '4 Habitaciones principales',
                '3 Baños clásicos',
                '2 Plazas de garaje',
                'Biblioteca con chimenea',
                'Comedor formal',
                'Sala de estar principal',
                'Cocina gourmet',
                'Jardín con fuente central'
            ],
            amenities: [
                'Servicio de jardinería',
                'Limpieza semanal',
                'Mantenimiento incluido',
                'Área de juegos',
                'Zona de lectura exterior',
                'Parking para visitas'
            ]
        },
        'penthouse-lujo': {
            title: 'Penthouse de Lujo',
            price: '€15,000/mes',
            images: [
                'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Ubicado en el corazón de la ciudad, este penthouse ofrece vistas panorámicas de 360 grados y lujo sin compromisos.',
            features: [
                '3 Habitaciones de lujo',
                '3 Baños con jacuzzi',
                '2 Plazas de garaje VIP',
                'Terraza de 200 m²',
                'Jacuzzi exterior',
                'Bar privado',
                'Cocina de chef',
                'Sala de entretenimiento'
            ],
            amenities: [
                'Conserjería 24/7',
                'Servicio de valet parking',
                'Acceso a club privado',
                'Servicio de habitaciones',
                'Limousina disponible',
                'Chef personal'
            ]
        },
        'villa-contemporanea': {
            title: 'Villa Contemporánea',
            price: '€9,500/mes',
            images: [
                'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Diseño minimalista con líneas limpias, amplios espacios abiertos y una perfecta integración con el entorno natural.',
            features: [
                '4 Habitaciones minimalistas',
                '4 Baños modernos',
                '3 Plazas de garaje',
                'Piscina climatizada',
                'Sala de yoga',
                'Cocina abierta',
                'Terraza cubierta',
                'Jardín zen'
            ],
            amenities: [
                'Sistema de sonido integrado',
                'Iluminación LED inteligente',
                'Calefacción por suelo radiante',
                'Sistema de purificación de agua',
                'Cargador para vehículos eléctricos',
                'Servicio de limpieza eco-friendly'
            ]
        },
        'mansion-victoriana': {
            title: 'Mansión Victoriana',
            price: '€11,000/mes',
            images: [
                'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ],
            description: 'Arquitectura histórica cuidadosamente restaurada que combina el encanto del siglo XIX con todas las comodidades modernas.',
            features: [
                '7 Habitaciones históricas',
                '5 Baños restaurados',
                '3 Plazas de garaje',
                'Gran salón de baile',
                'Biblioteca de época',
                'Conservatorio',
                'Cocina moderna integrada',
                'Jardín inglés'
            ],
            amenities: [
                'Calefacción central',
                'Sistema de seguridad discreto',
                'Servicio de mayordomía',
                'Mantenimiento especializado',
                'Eventos privados permitidos',
                'Catering disponible'
            ]
        }
    };
    
    
    window.openModal = function(propertyId) {
        const property = propertyData[propertyId];
        if (!property) return;
        
        const modal = document.getElementById('propertyModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        modalTitle.textContent = property.title;
        
        modalBody.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <img src="${property.images[0]}" class="img-fluid rounded mb-3" alt="${property.title}">
                    <h4 class="text-luxury">${property.price}</h4>
                </div>
                <div class="col-md-6">
                    <p class="mb-4">${property.description}</p>
                    
                    <h6 class="fw-bold mb-2">Características:</h6>
                    <ul class="list-unstyled mb-4">
                        ${property.features.map(feature => `<li><i class="fas fa-check text-luxury me-2"></i>${feature}</li>`).join('')}
                    </ul>
                    
                    <h6 class="fw-bold mb-2">Servicios Incluidos:</h6>
                    <ul class="list-unstyled mb-4">
                        ${property.amenities.map(amenity => `<li><i class="fas fa-star text-luxury me-2"></i>${amenity}</li>`).join('')}
                    </ul>
                    
                    <div class="text-center">
                        <button class="btn btn-luxury" onclick="contactProperty('${propertyId}')">
                            <i class="fas fa-envelope me-2"></i>Contactar Ahora
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
    };
    
    window.contactProperty = function(propertyId) {
        const property = propertyData[propertyId];
        if (!property) return;
        
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('propertyModal'));
        modal.hide();
        
        
        const contactSection = document.getElementById('contacto');
        contactSection.scrollIntoView({ behavior: 'smooth' });
        
        
        setTimeout(() => {
            const propertySelect = document.getElementById('propiedad');
            propertySelect.value = propertyId;
            
            const messageTextarea = document.getElementById('mensaje');
            messageTextarea.value = `Hola, estoy interesado en la propiedad "${property.title}" (${property.price}). Me gustaría recibir más información y programar una visita.`;
            
            
            document.getElementById('nombre').focus();
        }, 1000);
    };
}


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


setTimeout(() => {
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 100);
    });
}, 500);