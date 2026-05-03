const globe = Globe()
(document.getElementById('globeViz'))
.globeImageUrl('https://unpkg.com/three-globe/example/img/earth-dark.jpg')
.bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
.backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png');

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.25;

// cities
const cities = {
  paris: { lat: 48.8566, lng: 2.3522 },
  tokyo: { lat: 35.6762, lng: 139.6503 },
  london: { lat: 51.5074, lng: -0.1278 },
  newyork: { lat: 40.7128, lng: -74.0060 }
};

// fly
function fly() {
  const val = document.getElementById("search").value.toLowerCase();
  if (cities[val]) {
    globe.pointOfView({
      lat: cities[val].lat,
      lng: cities[val].lng,
      altitude: 1.2
    }, 2000);
  }
}

// route mode
let route = [];
function routeMode() {
  route = [];
  globe.onGlobeClick(({ lat, lng }) => {
    route.push([lat, lng]);

    if (route.length >= 2) {
      globe.pathsData([{
        path: route,
        color: ['#00c3ff', '#00ff99'],
        width: 0.3
      }]);
    }
  });
}

// fake online users
let active = false;
function toggleUsers() {
  active = !active;

  if (active) {
    setInterval(() => {
      const users = Array.from({ length: 60 }).map(() => ({
        lat: (Math.random() * 180) - 90,
        lng: (Math.random() * 360) - 180,
        size: 0.05
      }));

      globe.pointsData(users);
    }, 2000);
  }
}