function initMap() {
  new google.maps.InfoWindow({ content: "", disableAutoPan: !0 });
  let a = { lat: 25.102, lng: 55.115 };
  myIcon = { path: "M20 5.9l-10-4.9 0 21 2 0 0-12 8-4.1Z", scale: 1.6363636363636365, anchor: new google.maps.Point(11, 22), fillOpacity: 1, fillColor: "#000000", strokeOpacity: 0 };
  let b = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: a,
    styles: [
      { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
      { elementType: "geometry.fill", stylers: [{ color: "#f5f5f5" }] },
      { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#858585" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
      { featureType: "administrative", elementType: "geometry", stylers: [{ visibility: "off" }] },
      { featureType: "administrative.land_parcel", elementType: "labels.text.fill", stylers: [{ color: "#bdbdbd" }] },
      { featureType: "poi", stylers: [{ visibility: "off" }] },
      { featureType: "poi", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
      { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
      { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
      { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
      { featureType: "road", stylers: [{ visibility: "off" }] },
      { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
      { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
      { featureType: "road.arterial", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
      { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#dadada" }] },
      { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
      { featureType: "road.local", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
      { featureType: "transit", stylers: [{ visibility: "off" }] },
      { featureType: "transit.line", elementType: "geometry", stylers: [{ color: "#e5e5e5" }] },
      { featureType: "transit.station", elementType: "geometry", stylers: [{ color: "#eeeeee" }] },
      { featureType: "water", elementType: "geometry", stylers: [{ color: "#EDEDED" }] },
      { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
    ],
  });
  new google.maps.Marker({ position: a, map: b, icon: myIcon });
}
window.initMap = initMap;
let googleMapLoaded = !1;
jQuery(window).on("scroll", function () {
  if (!1 === googleMapLoaded && jQuery(window).scrollTop() > jQuery("#map").offset().top - jQuery(window).height()) {
    googleMapLoaded = !0;
    let a = document.createElement("script");
    (a.type = "text/javascript"), (a.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyBUObrzHB_pcuCRlMbDPaIe385_I5t9WJo&callback=initMap"), document.body.appendChild(a);
  }
});
