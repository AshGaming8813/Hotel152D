// Three.js Background Animation (Building / Abstract cubes)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('hero-3d-container').appendChild(renderer.domElement);

// Create abstract glowing boxes representing hotel structure
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ 
    color: 0x111111,
    roughness: 0.1,
    metalness: 0.8
});

const cubes = [];
for(let i=0; i<30; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = (Math.random() - 0.5) * 20;
    mesh.position.y = (Math.random() - 0.5) * 20;
    mesh.position.z = (Math.random() - 0.5) * 10 - 5;
    
    mesh.rotation.x = Math.random() * 2 * Math.PI;
    mesh.rotation.y = Math.random() * 2 * Math.PI;
    
    // Scale randomly with some tall ones for "building" look
    mesh.scale.x = Math.random() * 2;
    mesh.scale.y = Math.random() * 5 + 1;
    mesh.scale.z = Math.random() * 2;
    
    scene.add(mesh);
    cubes.push(mesh);
}

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040); // Soft white light
scene.add(ambientLight);

const goldLight = new THREE.PointLight(0xffdf00, 2, 50);
goldLight.position.set(2, 2, 2);
scene.add(goldLight);

const blueLight = new THREE.PointLight(0x0055ff, 1, 50);
blueLight.position.set(-5, -2, -5);
scene.add(blueLight);

camera.position.z = 10;

// Animation Loop
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    
    time += 0.005;
    
    cubes.forEach((cube, i) => {
        cube.rotation.x += 0.001 * (i % 3 + 1);
        cube.rotation.y += 0.002 * (i % 2 + 1);
        cube.position.y += Math.sin(time + i) * 0.01;
    });
    
    // Move lights to simulate dynamic hotel lighting / night highway
    goldLight.position.x = Math.cos(time * 2) * 10;
    goldLight.position.z = Math.sin(time * 2) * 5;
    
    renderer.render(scene, camera);
}
animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Vanilla Tilt
VanillaTilt.init(document.querySelectorAll(".3d-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2
});

VanillaTilt.init(document.querySelectorAll(".offer-card"), {
    max: 10,
    speed: 300
});

// Night Mode Toggle (simulating evening switch)
const themeToggleBtn = document.getElementById('themeToggle');
const body = document.body;

function checkTimeForNightMode() {
    const hour = new Date().getHours();
    if (hour >= 18 || hour < 6) {
        body.setAttribute('data-theme', 'night');
        goldLight.intensity = 3; // Brighter gold at night
        blueLight.intensity = 2;
    }
}
checkTimeForNightMode();

themeToggleBtn.addEventListener('click', () => {
    if(body.getAttribute('data-theme') === 'night') {
        body.removeAttribute('data-theme');
        goldLight.intensity = 2;
    } else {
        body.setAttribute('data-theme', 'night');
        goldLight.intensity = 3;
    }
});


// Traveller Mode
function closeTraveller() {
    document.getElementById('travellerModal').style.display = 'none';
}

function startTravellerMode() {
    const dist = Math.floor(Math.random() * 20) + 5; // Random 5-25 km
    const time = Math.floor(dist * 1.5); // Approx mins
    
    document.getElementById('distanceInfo').innerHTML = `
        <div style="margin: 1rem 0; padding: 1rem; background: rgba(255,165,0,0.2); border-radius: 8px;">
            <p><strong>Distance to Hotel:</strong> ~${dist} km</p>
            <p><strong>Est. Arrival:</strong> ${time} mins</p>
            <p style="color:var(--gold); margin-top:0.5rem;">Your food will be ready when you arrive.</p>
        </div>
        <a href="#menu" class="gold-btn btn-full" onclick="closeTraveller()"><i class="fas fa-utensils"></i> Quick Meal Order</a>
        <a href="#location" class="dark-btn btn-full" onclick="closeTraveller()"><i class="fas fa-location-arrow"></i> Navigate Now</a>
    `;
}

// Table Order System
function openTableOrder() {
    document.getElementById('tableOrderModal').style.display = 'flex';
    document.getElementById('step1').style.display = 'block';
    document.getElementById('step2').style.display = 'none';
}

function closeTableOrder() {
    document.getElementById('tableOrderModal').style.display = 'none';
}

function nextTableStep() {
    const tableNum = document.getElementById('tableNum').value;
    if(tableNum) {
        document.getElementById('step1').style.display = 'none';
        document.getElementById('step2').style.display = 'block';
        document.getElementById('displayTableNum').innerText = tableNum;
        
        setTimeout(() => {
            document.querySelector('#step2 .mini-menu').innerHTML = `
                <p>Digital Menu Loaded for Table ${tableNum}.</p>
                <button class="gold-btn btn-full" onclick="window.location.href='#menu'; closeTableOrder();">Browse Full Menu</button>
            `;
        }, 1000);
    } else {
        alert("Please enter a valid table number!");
    }
}

// Room Booking Modal
let currentRoom = "";

function openBooking(roomName) {
    currentRoom = roomName;
    document.getElementById('roomNameLabel').innerText = roomName;
    document.getElementById('bookingModal').style.display = 'flex';
}

function closeBooking() {
    document.getElementById('bookingModal').style.display = 'none';
}

function submitBooking() {
    const name = document.getElementById('bname').value;
    const phone = document.getElementById('bphone').value;
    const checkin = document.getElementById('bcheckin').value;
    const checkout = document.getElementById('bcheckout').value;
    const guests = document.getElementById('bguests').value;
    
    if(!name || !phone || !checkin || !checkout) {
        alert("Please fill all details!");
        return;
    }
    
    const msg = `*New Booking Request*%0A%0A*Room:* ${currentRoom}%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Check-in:* ${checkin}%0A*Check-out:* ${checkout}%0A*Guests:* ${guests}`;
    
    // Replace with actual WhatsApp Number
    window.open(`https://wa.me/919999999999?text=${msg}`, '_blank');
    closeBooking();
}

// AI Food Suggestion
function suggestFood(mood) {
    const resultBox = document.getElementById('aiResult');
    resultBox.style.opacity = 0;
    
    setTimeout(() => {
        let suggestion = "";
        if(mood === 'hungry') {
            suggestion = "🍛 Recommendation: **Special Thali** or **Chicken Biryani**. Quick, filling, and perfect for the highway drive!";
        } else if(mood === 'family') {
            suggestion = "🥘 Recommendation: **Family Dinner Combo** (Dal Makhani, Shahi Paneer, Mixed Breads, and Ice Cream).";
        } else if(mood === 'tea') {
            suggestion = "☕ Recommendation: **Kulhad Chai with Mix Pakoras**. Best relaxing combo!";
        }
        
        resultBox.innerHTML = `<p style="margin-top: 1rem;">${suggestion}</p>`;
        resultBox.style.animation = "fadeInUp 0.5s ease-out forwards";
        resultBox.style.opacity = 1;
    }, 300);
}

// Close modals on clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(15, 15, 15, 0.95)';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(15, 15, 15, 0.9)';
        nav.style.boxShadow = 'none';
    }
});
