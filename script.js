
// Close mobile navbar after clicking any navigation link

const navbarCollapse = document.querySelector('.navbar-collapse');

const navLinks = document.querySelectorAll(
    '.navbar-collapse a'
);

navLinks.forEach(function(link) {
    link.addEventListener('click', function() {

        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            bootstrap.Collapse
                .getOrCreateInstance(navbarCollapse)
                .hide();
        }

    });
});


// WhatsApp Booking Integration

const myWhatsAppNumber = "918369376156";

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {

    bookingForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const inputs = bookingForm.querySelectorAll('input');
        const userMessage = bookingForm.querySelector('textarea').value;

        const name = inputs[0].value;
        const email = inputs[1].value;
        const phone = inputs[2].value;
        const guests = inputs[3].value;
        const checkin = inputs[4].value;
        const checkout = inputs[5].value;

        const message = `Hello Ayati Resort!

Name: ${name}
Email: ${email}
Phone: ${phone}
Guests: ${guests}
Check-in: ${checkin}
Check-out: ${checkout}
Message: ${userMessage}

I would like to enquire about booking.`;

        const whatsappURL =
            `https://wa.me/${myWhatsAppNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, '_blank');

    });

}
