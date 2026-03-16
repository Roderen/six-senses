$(function() {
  $(".popup-consultation form").on("submit", function(e) {
    e.preventDefault();
    let t = $(this);
    var o = new FormData(t[0]);
    t.addClass("sending"), $.ajax({
      type: "POST",
      url: t.attr("action"),
      data: o,
      contentType: !1,
      processData: !1,
      success: function(e) {
        $(".popup__form").remove(), $(".popup__thanks").css("display", "block"), t.removeClass("sending"), dataLayer.push({
          event: "userEvent",
          eventCategory: "conversions",
          eventAction: "formSubmit",
          eventLabel: "allLeads",
          eventNonInteraction: !1,
          firingOptions: "oncePerEvent"
        })
      },
      error: function() {
        alert("Oops... There was an error")
      }
    })
  })
}), $(function() {
  $(".popup-brochure form").on("submit", function(e) {
    e.preventDefault();
    let t = $(this);
    var o = new FormData(t[0]);
    t.addClass("sending"), $.ajax({
      type: "POST",
      url: t.attr("action"),
      data: o,
      contentType: !1,
      processData: !1,
      success: function(e) {
        window.location.href = "https://cdn.metropolitan.realestate/brochures/Six-Senses-Residences-The%20Palm-Digital-Brochure.pdf", t.removeClass("sending"), dataLayer.push({
          event: "userEvent",
          eventCategory: "conversions",
          eventAction: "formSubmit",
          eventLabel: "allLeads",
          eventNonInteraction: !1,
          firingOptions: "oncePerEvent"
        })
      },
      error: function() {
        alert("Oops... There was an error")
      }
    })
  })
}), $(function() {
  $(".popup-floor form").on("submit", function(e) {
    e.preventDefault();
    let t = $(this);
    var o = new FormData(t[0]);
    t.addClass("sending"), $.ajax({
      type: "POST",
      url: t.attr("action"),
      data: o,
      contentType: !1,
      processData: !1,
      success: function(e) {
        window.location.href = "https://cdn.metropolitan.realestate/brochures/Six%20Senses%20Residence%20floor%20plans.pdf", t.removeClass("sending"), dataLayer.push({
          event: "userEvent",
          eventCategory: "conversions",
          eventAction: "formSubmit",
          eventLabel: "allLeads",
          eventNonInteraction: !1,
          firingOptions: "oncePerEvent"
        })
      },
      error: function() {
        alert("Oops... There was an error")
      }
    })
  })
}), $(function() {
  $(".footer__form").on("submit", function(e) {
    e.preventDefault();
    let t = $(this);
    var o = new FormData(t[0]);
    t.addClass("sending"), $.ajax({
      type: "POST",
      url: t.attr("action"),
      data: o,
      contentType: !1,
      processData: !1,
      success: function(e) {
        $(".form__succsess").css("display", "flex"), t.removeClass("sending")
      },
      error: function() {
        alert("Oops... There was an error")
      }
    })
  })
});
const formSuccsess = document.querySelector(".form__succsess");
document.querySelector(".form__succsess-close").addEventListener("click", () => {
  formSuccsess.style.display = "none"
});
const allLinks = document.querySelectorAll('a[href="#"]');
allLinks.forEach(e => {
  e.addEventListener("click", e => {
    e.preventDefault()
  })
});
const screenWidth = window.screen.width;
if (screenWidth > 1024) {
  gsap.registerPlugin(ScrollTrigger), document.querySelectorAll(".rellax").forEach(e => {
    gsap.timeline({
      scrollTrigger: {
        trigger: e,
        start: "top 50%",
        end: "top 0%",
        scrub: 0
      }
    }).to(e, {
      top: -80
    })
  }), document.querySelectorAll(".all-line").forEach(e => {
    gsap.timeline({
      scrollTrigger: {
        trigger: e,
        start: "top 50%",
        end: "top 0%",
        scrub: 1
      }
    }).to(e, {
      height: 200
    })
  });
  let e = document.querySelector(".intro__payment-line__animate");
  gsap.timeline({
    scrollTrigger: {
      trigger: e,
      start: "top 75%",
      end: "top 0%",
      scrub: 1
    }
  }).to(e, {
    width: 300
  })
}
const body = document.body,
  html = document.querySelector("html"),
  popup = document.querySelectorAll(".popup"),
  popupInner = document.querySelectorAll(".popup-inner"),
  popupClose = document.querySelectorAll(".popup-close"),
  popupConsultationBtn = document.querySelectorAll(".popup-consultation-btn"),
  popupBrochureBtn = document.querySelector(".popup-brochure-btn"),
  popupAboutBtn = document.querySelector(".popup-about-btn"),
  popupDownload = document.querySelectorAll(".floors__block-download"),
  popupBrochureBtnMobile = document.querySelector(".download__brochure-mobile"),
  popupConsultation = document.querySelector(".popup-consultation"),
  popupBrochure = document.querySelector(".popup-brochure"),
  popupFloor = document.querySelector(".popup-floor");

function floorsTabs() {
  var e = document.querySelectorAll(".floors__btn"),
    t = document.querySelectorAll(".floors__block"),
    o = document.querySelectorAll(".floors__block-line"),
    l = 0;

  function r() {
    t.forEach(e => {
      e.classList.contains("floors__block-active") && e.classList.remove("floors__block-active")
    }), t[l].classList.add("floors__block-active"), e.forEach(e => {
      e.classList.contains("floors__btn-active") && e.classList.remove("floors__btn-active")
    }), e[l].classList.add("floors__btn-active")
  }
  e.forEach((t, s) => {
    t.addEventListener("click", () => {
      var n;
      e.forEach(e => {
        e.classList.remove("floors__btn-active")
      }), t.classList.add("floors__btn-active"), o.forEach(e => {
        e.classList.remove("wow", "animate__", "animate__fadeInLeft", "animate__delay-1s", "animated"), e.classList.add("animate__animated", "animate__fadeInLeft")
      }), l = n = s, r()
    })
  }), r()
}
popupClose.forEach(e => {
  e.addEventListener("click", () => {
    popup.forEach(e => {
      e.classList.remove("popup-active")
    }), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
  })
}), popupConsultationBtn.forEach(e => {
  e.addEventListener("click", () => {
    popupConsultation.classList.add("popup-active"), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
  })
}), popupBrochureBtn.addEventListener("click", () => {
  popupBrochure.classList.add("popup-active"), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
}), popupBrochureBtnMobile.addEventListener("click", () => {
  popupBrochure.classList.add("popup-active"), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
}), popupAboutBtn.addEventListener("click", () => {
  popupConsultation.classList.add("popup-active"), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
}), popupDownload.forEach(e => {
  e.addEventListener("click", () => {
    popupFloor.classList.add("popup-active"), body.style.overflowX = "hidden", html.style.overflowX = "hidden"
  })
}), Fancybox.bind("[data-fancybox]", {
  hideScrollbar: !0
}), floorsTabs();
const limitNumber = e => {
    let t = e.value;
    e.value = t.replace(/[A-Za-zА-Яа-яЁё]/g, "")
  },
  limitEmail = e => {
    let t = e.value;
    e.value = t.replace(/[А-Яа-яЁё]/g, "")
  };

function formValidInput() {
  document.querySelectorAll("form").forEach(e => {
    e.querySelectorAll("input").forEach(e => {
      e.addEventListener("change", t => {
        e.value ? e.nextElementSibling.classList.add("form-label-valid") : e.nextElementSibling.classList.remove("form-label-valid")
      })
    })
  })
}
formValidInput();
const popupForms = document.querySelectorAll(".popup__form");
popupForms.forEach(e => {
  var t = e.querySelectorAll(".popup__form-input"),
    o = e.querySelector(".popup__button");
  t.forEach(() => {
    o.addEventListener("click", () => {
      t.forEach(e => {
        "" === e.value ? e.classList.add("invalid-input") : e.classList.remove("invalid-input")
      })
    })
  })
});
const footerFormInputs = document.querySelectorAll(".footer__form-input"),
  footerFormBtn = document.querySelector(".footer__button");

function initMap() {
  new google.maps.InfoWindow({
    content: "",
    disableAutoPan: !0
  });
  let e = {
    lat: 25.102,
    lng: 55.115
  };
  myIcon = {
    path: "M20 5.9l-10-4.9 0 21 2 0 0-12 8-4.1Z",
    scale: 1.6363636363636365,
    anchor: new google.maps.Point(11, 22),
    fillOpacity: 1,
    fillColor: "#000000",
    strokeOpacity: 0
  };
  let t = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: e,
    styles: [{
      elementType: "geometry",
      stylers: [{
        color: "#f5f5f5"
      }]
    }, {
      elementType: "geometry.fill",
      stylers: [{
        color: "#f5f5f5"
      }]
    }, {
      elementType: "labels.icon",
      stylers: [{
        visibility: "off"
      }]
    }, {
      elementType: "labels.text.fill",
      stylers: [{
        color: "#858585"
      }]
    }, {
      elementType: "labels.text.stroke",
      stylers: [{
        color: "#f5f5f5"
      }]
    }, {
      featureType: "administrative",
      elementType: "geometry",
      stylers: [{
        visibility: "off"
      }]
    }, {
      featureType: "administrative.land_parcel",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#bdbdbd"
      }]
    }, {
      featureType: "poi",
      stylers: [{
        visibility: "off"
      }]
    }, {
      featureType: "poi",
      elementType: "geometry",
      stylers: [{
        color: "#eeeeee"
      }]
    }, {
      featureType: "poi",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#757575"
      }]
    }, {
      featureType: "poi.park",
      elementType: "geometry",
      stylers: [{
        color: "#e5e5e5"
      }]
    }, {
      featureType: "poi.park",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#9e9e9e"
      }]
    }, {
      featureType: "road",
      stylers: [{
        visibility: "off"
      }]
    }, {
      featureType: "road",
      elementType: "geometry",
      stylers: [{
        color: "#ffffff"
      }]
    }, {
      featureType: "road",
      elementType: "labels.icon",
      stylers: [{
        visibility: "off"
      }]
    }, {
      featureType: "road.arterial",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#757575"
      }]
    }, {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{
        color: "#dadada"
      }]
    }, {
      featureType: "road.highway",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#616161"
      }]
    }, {
      featureType: "road.local",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#9e9e9e"
      }]
    }, {
      featureType: "transit",
      stylers: [{
        visibility: "off"
      }]
    }, {
      featureType: "transit.line",
      elementType: "geometry",
      stylers: [{
        color: "#e5e5e5"
      }]
    }, {
      featureType: "transit.station",
      elementType: "geometry",
      stylers: [{
        color: "#eeeeee"
      }]
    }, {
      featureType: "water",
      elementType: "geometry",
      stylers: [{
        color: "#EDEDED"
      }]
    }, {
      featureType: "water",
      elementType: "labels.text.fill",
      stylers: [{
        color: "#9e9e9e"
      }]
    }, ]
  });
  new google.maps.Marker({
    position: e,
    map: t,
    icon: myIcon
  })
}
footerFormInputs.forEach(() => {
  footerFormBtn.addEventListener("click", () => {
    footerFormInputs.forEach(e => {
      "" === e.value ? e.classList.add("invalid-input") : e.classList.remove("invalid-input")
    })
  })
}), window.initMap = initMap;
let googleMapLoaded = !1;

function userPoints(e) {
  let t = 0,
    o = 0;
  for (let [l, r] of (t += Object.keys(e).length / 10, void 0 !== e.focus && e.focus >= Object.keys(e).length - 2 && (t += .2), void 0 !== e.click && (t += .1), Object.entries(e))) "focus" != l && "click" != l && (o += r);
  return void 0 !== e.focus && o >= Object.keys(e).length - 2 && (t += .2), saveCookie("user_score", t), t
}

function saveCookie(e, t, o = 30) {
  let l = new Date(Date.now() + 86400 * o * 1e3);
  document.cookie = e + "=" + t + "; path=/; expires=" + l.toGMTString()
}

function readCookie(e) {
  let t = document.cookie.match(RegExp("(?:^|; )" + e.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, "\\$1") + "=([^;]*)"));
  return t ? decodeURIComponent(t[1]) : void 0
}
jQuery(window).on("scroll", function() {
  if (!1 === googleMapLoaded && jQuery(window).scrollTop() > jQuery("#map").offset().top - jQuery(window).height()) {
    googleMapLoaded = !0;
    let e = document.createElement("script");
    e.type = "text/javascript", e.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyBUObrzHB_pcuCRlMbDPaIe385_I5t9WJo&callback=initMap", document.body.appendChild(e)
  }
}), $(document).ready(function() {
  let e = {};
  $(document).on("input", "input", function() {
    let t = $(this).attr("name");
    void 0 !== e[t] ? e[t] = e[t] + 1 : e[t] = 1
  }).on("focus", "input", function() {
    void 0 !== e.focus ? e.focus = e.focus + 1 : e.focus = 1
  }).on("click", "button, a", function() {
    void 0 !== e.click ? e.click = e.click + 1 : e.click = 1
  }), $("form").submit(function() {
    userPoints(e)
  })
});