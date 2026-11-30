// ==========================================================================
// 1. INICIALIZACIÓN DE COMPONENTES DE LA INVITACIÓN (Al cargar el DOM)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('wedding-form');
    const successMessage = document.getElementById('success-message');
    const rsvpHeader = document.getElementById('rsvp-header');

    // URL DE TU GOOGLE SCRIPT:
    const GOOGLE_SCRIPT_URL =
        'https://script.google.com/macros/s/AKfycbwX-o1rKdV9iHUY9XDCVaS_YJpEQecLpFHakYoARofblexsZVl5Nl7FF69-RE47fvi7/exec';

    // Validación de UX: ¿Ya confirmó asistencia en este dispositivo?
    if (localStorage.getItem('wedding_rsvp_completed') === 'true') {
        if (rsvpHeader) rsvpHeader.style.display = 'none';
        if (form) form.style.display = 'none';
        if (successMessage) successMessage.style.display = 'block';
    }

    // ENVÍO DE DATOS A GOOGLE SHEETS EN SEGUNDO PLANO
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitButton = form.querySelector('button[type="submit"]');
            const originalButtonText = submitButton ? submitButton.textContent : 'Confirmar Asistencia';

            if (submitButton) {
                submitButton.textContent = 'Enviando...';
                submitButton.disabled = true;
            }

            const formData = new FormData(form);

            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: formData,
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}`);
                    }
                    return response.json();
                })
                .then((data) => {
                    if (data.result === 'success') {
                        localStorage.setItem('wedding_rsvp_completed', 'true');

                        if (rsvpHeader) rsvpHeader.style.display = 'none';
                        form.style.display = 'none';
                        if (successMessage) {
                            successMessage.style.display = 'block';
                            successMessage.scrollIntoView({ behavior: 'smooth' });
                        }
                    } else if (data.message === 'already_exists') {
                        alert(
                            'Este nombre ya se encuentra registrado. Si te equivocaste, comunicate con los novios.'
                        );
                        if (submitButton) {
                            submitButton.textContent = originalButtonText;
                            submitButton.disabled = false;
                        }
                    } else {
                        alert('Hubo un error al enviar. Por favor, intentá de nuevo.');
                        if (submitButton) {
                            submitButton.textContent = originalButtonText;
                            submitButton.disabled = false;
                        }
                    }
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('Ocurrió un error de conexión.');
                    if (submitButton) {
                        submitButton.textContent = originalButtonText;
                        submitButton.disabled = false;
                    }
                });
        });
    }

    // ==========================================================================
    // 2. LÓGICA DEL RELOJ DE CUENTA REGRESIVA
    // ==========================================================================
    // Nota: en JS los meses van de 0 a 11 (9 = Octubre)
    const weddingDate = new Date(2026, 9, 9, 18, 30, 0).getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const updateCountdown = () => {
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

        const now = Date.now();
        const distance = weddingDate - now;

        if (distance <= 0) {
            clearInterval(countdownTimer);
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = days.toString().padStart(2, '0');
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
    };

    updateCountdown();
    const countdownTimer = setInterval(updateCountdown, 1000);

    // ==========================================================================
    // 3. LÓGICA DEL CARRUSEL AUTOMÁTICO RESPONSIVE
    // ==========================================================================
    let currentSlide = 0;
    const slideInterval = 4000;

    function getVisibleSlides() {
        return Array.from(document.querySelectorAll('.slide')).filter((slide) => {
            return window.getComputedStyle(slide).display !== 'none';
        });
    }

    function syncSlides() {
        const activeSlides = getVisibleSlides();
        document.querySelectorAll('.slide').forEach((s) => s.classList.remove('active'));

        if (activeSlides.length === 0) return;

        currentSlide = currentSlide % activeSlides.length;
        activeSlides[currentSlide].classList.add('active');
    }

    function nextSlide() {
        const activeSlides = getVisibleSlides();
        if (activeSlides.length === 0) return;

        currentSlide = (currentSlide + 1) % activeSlides.length;
        syncSlides();
    }

    syncSlides();
    setInterval(nextSlide, slideInterval);

    window.addEventListener('resize', () => {
        currentSlide = 0;
        syncSlides();
    });
});