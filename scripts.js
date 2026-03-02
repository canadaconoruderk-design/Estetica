document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Form Data
            const name = document.getElementById('name').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const notes = document.getElementById('notes').value;

            // Owner's Phone Number (Replace with the actual number)
            const ownerPhone = "5491122334455"; // Example Argentine number

            // Construct Message
            const message = `✨ *NUEVA CITA - ETHEREAL BEAUTY* ✨%0A%0A` +
                            `👤 *Cliente:* ${name}%0A` +
                            `💆 *Servicio:* ${service}%0A` +
                            `📅 *Fecha:* ${date}%0A` +
                            `⏰ *Hora:* ${time}%0A` +
                            `📝 *Notas:* ${notes || 'Sin notas'}%0A%0A` +
                            `¡Hola! Me gustaría confirmar esta cita.`;

            // WhatsApp Web URL
            const whatsappURL = `https://wa.me/${ownerPhone}?text=${message}`;

            // Open in new tab
            window.open(whatsappURL, '_blank');
        });
    }

    // Smooth scroll for nav links (if on the same page)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
