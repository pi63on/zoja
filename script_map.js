function onCircleOver(){
    let myImage = document.getElementById("kominik");
    myImage.style.opacity = 1;    
}
function onCircleOut(){
    let myImage = document.getElementById("kominik");
    myImage.style.opacity = 0;    
}

// initialize map
let myMap = L.map('map', {
    center: [48.145991, 17.10537],
    zoom: 13,
    minZoom: 13,
    maxZoom: 16,
});

// bounds setting
let southWest = L.latLng(48.036315, 17.018509),
    northEast = L.latLng(48.2, 17.215233),
    bounds = L.latLngBounds(southWest, northEast);

//create tile layer from third-party provider
let Stadia_StamenTonerLite = L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.{ext}', {
	minZoom: 13,
	maxZoom: 16,
    maxBounds: bounds,
	attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
	ext: 'png'
}).addTo(myMap);

// let marker = L.marker([51.5, -0.09]).addTo(map);
// kominik point
let circle = L.circle([48.171259, 17.12702], {
    color: 'black',
    fillColor: 'rgb(0, 0, 0)',
    fillOpacity: 0,
    color: 'rgb(0, 0, 0)',
    radius: 50
}).addTo(myMap);
//circle event handlinn
circle.on("mouseover", onCircleOver);
circle.on("mouseout", onCircleOut);

// cvernocka
let circle2 = L.circle([48.185382, 17.133844], {
    color: 'black',
    fillColor: 'rgb(0, 0, 0)',
    fillOpacity: 0,
    color: 'rgb(0, 0, 0)',
    radius: 50
}).addTo(myMap);

// caustics
let circle3 = L.circle([48.155759, 17.116549], {
    color: 'black',
    fillColor: 'rgb(0, 0, 0)',
    fillOpacity: 0,
    color: 'rgb(0, 0, 0)',
    radius: 50
}).addTo(myMap);
//circle event handlinn
circle3.on("mouseover", onCircleOver);
circle3.on("mouseout", onCircleOut);




// path object
// let path = L.polyline([
//     [48.139802, 17.1173],
//     [48.13986, 17.122364],
//     [48.145702, 17.123737]
//     ], {
//         color: 'black',
//         weight: 5,
//         stroke: true,
//         lineJoin: 'round',

//     }).addTo(map);
// marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();
// circle.bindPopup("I am a circle.");
// let popup = L.popup()
//     .setLatLng([51.513, -0.09])
//     .setContent("I am a standalone popup.")
//     // .addTo(map);
//     .openOn(map);

// onclick show latlong
let popup = L.popup();

function onMapClick(e) {
    popup
        .setLatLng(e.latlng)
        .setContent("You clicked the map at " + e.latlng.toString())
        .openOn(myMap);
}

myMap.on('click', onMapClick);