// Room Rates per night
const ROOM_RATES = {
    standard: 80,
    deluxe: 150,
    presidential: 300
};

// Default Included Perks
const includedPerks = "Free High-Speed Wi-Fi, Continental Breakfast Buffet & Airport Shuttle Pickup";

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    const perksElement = document.getElementById('perksList');
    if (perksElement) {
        perksElement.textContent = `✨ ${includedPerks}`;
    }

    const bookingForm = document.getElementById('bookingForm');
    const confirmationCard = document.getElementById('confirmationCard');
    const newBookingBtn = document.getElementById('newBookingBtn');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const guestName = document.getElementById('guestName').value.trim();
        const roomType = document.getElementById('roomType').value;
        const checkIn = new Date(document.getElementById('checkIn').value);
        const checkOut = new Date(document.getElementById('checkOut').value);

        if (checkOut <= checkIn) {
            alert('Check-out date must be after check-in date.');
            return;
        }

        const timeDiff = checkOut.getTime() - checkIn.getTime();
        const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
        const pricePerNight = ROOM_RATES[roomType] || 80;
        let totalAmount = nights * pricePerNight;
        const bookingId = "GLH-" + Math.floor(100000 + Math.random() * 900000);

        // Feature: Promo Code Discount
        const promoCode = (document.getElementById('promoCode')?.value || '').trim().toUpperCase();
        let discountNote = "";
        if (promoCode === "SAVE20") {
            totalAmount = Math.round(totalAmount * 0.80);
            discountNote = " (20% Promo Applied)";
        } else if (promoCode === "SAVE10") {
            totalAmount = Math.round(totalAmount * 0.90);
            discountNote = " (10% Promo Applied)";
        }

        // Populate Confirmation Card
        document.getElementById('confBookingId').textContent = bookingId;
        document.getElementById('confGuest').textContent = guestName;
        document.getElementById('confRoom').textContent = roomType.toUpperCase();
        document.getElementById('confNights').textContent = nights;
        document.getElementById('confTotal').textContent = `$${totalAmount}${discountNote}`;
        document.getElementById('confPerks').textContent = includedPerks;

        bookingForm.parentElement.classList.add('hidden');
        confirmationCard.classList.remove('hidden');
    });

    newBookingBtn.addEventListener('click', () => {
        bookingForm.reset();
        bookingForm.parentElement.classList.remove('hidden');
        confirmationCard.classList.add('hidden');
    });
});
