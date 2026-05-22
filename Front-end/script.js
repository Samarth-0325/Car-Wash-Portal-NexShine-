

// const API_BASE_URL = 'http://localhost:8080/Car';
// const SHOP_API = 'http://localhost:8080/Shop';


// let bookings = [];
// let shops = [];
// let currentFilter = 'all';


// const form = document.getElementById('bookingForm');
// const bookingGrid = document.getElementById('bookingGrid');
// const shopsGrid = document.getElementById('shopsGrid');
// const searchInput = document.getElementById('searchInput');
// const filterBtns = document.querySelectorAll('.filter-btn');
// const loader = document.getElementById('loader');


// document.addEventListener('DOMContentLoaded', () => {
//     loadShops();
//     loadBookings();
// });


// async function loadShops() {
//     try {
//         const res = await fetch(SHOP_API);
//         shops = await res.json();
//         renderShops();
//     } catch (err) {
//         console.log(err);
//         shopsGrid.innerHTML = "Error loading shops";
//     }
// }

// // ==============================
// // BOOKINGS GET
// // ==============================
// async function loadBookings() {
//     showLoader();
//     try {
//         const res = await fetch(API_BASE_URL);
//         bookings = await res.json();
//         renderBookings();
//     } catch (err) {
//         console.log(err);
//         bookingGrid.innerHTML = "Error loading bookings";
//     } finally {
//         hideLoader();
//     }
// }


// form.addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const newBooking = {
//         customerName: document.getElementById('cName').value,
//         phoneNumber: document.getElementById('cPhone').value,
//         carModel: document.getElementById('cModel').value,
//         washType: document.getElementById('cWashType').value,
//         status: "PENDING"
      
//     };

//     try {
//         const res = await fetch(API_BASE_URL, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(newBooking)
//         });

//         const saved = await res.json();

//         bookings.unshift(saved);
//         form.reset();
//         renderBookings();

//         alert("Booking successful!");

//     } catch (err) {
//         console.log(err);
//         alert("Error submitting booking");
//     }
// });


// function renderBookings() {

//     const searchVal = searchInput.value.toLowerCase();

//     const filtered = bookings.filter(b => {

//         const matchSearch =
//             b.customerName.toLowerCase().includes(searchVal) ||
//             b.phoneNumber.includes(searchVal);

//         const matchStatus =
//             currentFilter === 'all' || b.status === currentFilter;

//         return matchSearch && matchStatus;
//     });

//     bookingGrid.innerHTML = '';

//     if (filtered.length === 0) {
//         bookingGrid.innerHTML = "No bookings found";
//         return;
//     }

//     filtered.forEach(b => {
//         const card = document.createElement('div');
//         card.className = 'card';

//         card.innerHTML = `
//             <h3>${b.customerName}</h3>
//             <p><strong>Car:</strong> ${b.carModel}</p>
//             <p><strong>Wash:</strong> ${b.washType}</p>
//             <p><strong>Phone:</strong> ${b.phoneNumber}</p>

//             <p><strong>Booked At:</strong>
//                 ${b.bookAt
//                 ? new Date(b.bookAt).toLocaleString()
//                 : 'Not Available'}
//             </p>

//             <span class="status ${b.status}">${b.status}</span>
//         `;

//         bookingGrid.appendChild(card);
//     });
// }


// function renderShops() {

//     shopsGrid.innerHTML = '';

//     if (shops.length === 0) {
//         shopsGrid.innerHTML = "No shops found";
//         return;
//     }

//     shops.forEach(s => {
//         const card = document.createElement('div');
//         card.className = 'card shop-card';

//         card.innerHTML = `
//             <h3>${s.shopName}</h3>
//             <p>${s.address}</p>
//             <p>${s.phonNumber}</p>
//         `;
//         const distance = calculateDistance(
//     userLat,
//     userLng,
//     s.latitude,
//     s.longitude
// ).toFixed(2);

// <p>${distance} km away</p>

//         shopsGrid.appendChild(card);
//     });
// }


// function showLoader() {
//     loader.style.display = "block";
//     bookingGrid.style.display = "none";
// }

// function hideLoader() {
//     loader.style.display = "none";
//     bookingGrid.style.display = "grid";
// }

// searchInput.addEventListener('input', renderBookings);

// filterBtns.forEach(btn => {
//     btn.addEventListener('click', () => {
//         filterBtns.forEach(b => b.classList.remove('active'));
//         btn.classList.add('active');
//         currentFilter = btn.dataset.status;
//         renderBookings();

       
//     });
// });
const API_BASE_URL = 'http://localhost:8080/Car';
const SHOP_API = 'http://localhost:8080/Shop';

// ==============================
// STATE
// ==============================

let bookings = [];
let shops = [];
let currentFilter = 'all';

// ==============================
// DOM
// ==============================

const form = document.getElementById('bookingForm');
const bookingGrid = document.getElementById('bookingGrid');
const shopsGrid = document.getElementById('shopsGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const loader = document.getElementById('loader');

// ==============================
// INITIAL LOAD
// ==============================

document.addEventListener('DOMContentLoaded', () => {

    loadShops();
    loadBookings();
});

// ==============================
// LOAD SHOPS
// ==============================

async function loadShops() {

    try {

        const res = await fetch(SHOP_API);

        shops = await res.json();

        renderShops();

    } catch (err) {

        console.log(err);

        shopsGrid.innerHTML = "Error loading shops";
    }
}

// ==============================
// LOAD BOOKINGS
// ==============================

async function loadBookings() {

    showLoader();

    try {

        const res = await fetch(API_BASE_URL);

        bookings = await res.json();

        renderBookings();

    } catch (err) {

        console.log(err);

        bookingGrid.innerHTML = "Error loading bookings";

    } finally {

        hideLoader();
    }
}

// ==============================
// CREATE BOOKING
// ==============================

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const newBooking = {

        customerName: document.getElementById('cName').value,

        phoneNumber: document.getElementById('cPhone').value,

        carModel: document.getElementById('cModel').value,

        washType: document.getElementById('cWashType').value,

        status: "PENDING"
    };

    try {

        const res = await fetch(API_BASE_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newBooking)
        });

        const saved = await res.json();

        bookings.unshift(saved);

        form.reset();

        renderBookings();

        alert("Booking successful!");

    } catch (err) {

        console.log(err);

        alert("Error submitting booking");
    }
});

// ==============================
// RENDER BOOKINGS
// ==============================

function renderBookings() {

    const searchVal = searchInput.value.toLowerCase();

    const filtered = bookings.filter(b => {

        const matchSearch =

            b.customerName.toLowerCase().includes(searchVal) ||

            b.phoneNumber.includes(searchVal);

        const matchStatus =

            currentFilter === 'all' ||

            b.status === currentFilter;

        return matchSearch && matchStatus;
    });

    bookingGrid.innerHTML = '';

    if (filtered.length === 0) {

        bookingGrid.innerHTML = "No bookings found";

        return;
    }

    filtered.forEach(b => {

        const card = document.createElement('div');

        card.className = 'card';

        card.innerHTML = `

            <h3>${b.customerName}</h3>

            <p><strong>Car:</strong> ${b.carModel}</p>

            <p><strong>Wash:</strong> ${b.washType}</p>

            <p><strong>Phone:</strong> ${b.phoneNumber}</p>

            <p>
                <strong>Booked At:</strong>

                ${b.bookAt
                    ? new Date(b.bookAt).toLocaleString()
                    : 'Not Available'}
            </p>

            <span class="status ${b.status}">
                ${b.status}
            </span>
        `;

        bookingGrid.appendChild(card);
    });
}

// ==============================
// RENDER SHOPS
// ==============================

function renderShops() {

    shopsGrid.innerHTML = '';

    if (shops.length === 0) {

        shopsGrid.innerHTML = "No shops found";

        return;
    }

   shops.forEach(s => {

    const card = document.createElement('div');

    card.className = 'card shop-card';

    card.innerHTML = `

        <h3>${s.shopName}</h3>

        <div class="shop-details hidden">

            <p>${s.address}</p>

            <p>${s.phonNumber}</p>

        </div>
    `;

    card.addEventListener('click', () => {

        document.querySelectorAll('.shop-card').forEach(otherCard => {

            if(otherCard !== card){

                otherCard.classList.remove('expanded');

                const otherDetails =
                    otherCard.querySelector('.shop-details');

                otherDetails.classList.add('hidden');
            }
        });

        const details = card.querySelector('.shop-details');

        details.classList.toggle('hidden');

        card.classList.toggle('expanded');
    });

    shopsGrid.appendChild(card);
});
}

// ==============================
// LOADER
// ==============================

function showLoader() {

    loader.style.display = "block";

    bookingGrid.style.display = "none";
}

function hideLoader() {

    loader.style.display = "none";

    bookingGrid.style.display = "grid";
}

// ==============================
// SEARCH
// ==============================

searchInput.addEventListener('input', renderBookings);

// ==============================
// FILTER
// ==============================

filterBtns.forEach(btn => {

    btn.addEventListener('click', () => {

        filterBtns.forEach(b =>
            b.classList.remove('active')
        );

        btn.classList.add('active');

        currentFilter = btn.dataset.status;

        renderBookings();
    });
});