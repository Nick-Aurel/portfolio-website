// Modal interactivity (Projects page)

$("#thumb-hackathon").on("click", function() { // ← click event

  // ↓ action snippets ↓
  $("#modal-overlay").removeClass("hidden");
  $("#modal-img-hackathon").addClass("hidden");
  $("#modal-img-library").addClass("hidden");
  $("#modal-img-coffee").addClass("hidden");
  $("#modal-img-poster").addClass("hidden");
  $("#modal-img-hackathon").removeClass("hidden");
  $("#modal-caption").removeClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

$("#thumb-library").on("click", function() { // ← click event

  // ↓ action snippets ↓
  $("#modal-overlay").removeClass("hidden");
  $("#modal-img-hackathon").addClass("hidden");
  $("#modal-img-library").addClass("hidden");
  $("#modal-img-coffee").addClass("hidden");
  $("#modal-img-poster").addClass("hidden");
  $("#modal-img-library").removeClass("hidden");
  $("#modal-caption").removeClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

$("#thumb-coffee").on("click", function() { // ← click event

  // ↓ action snippets ↓
  $("#modal-overlay").removeClass("hidden");
  $("#modal-img-hackathon").addClass("hidden");
  $("#modal-img-library").addClass("hidden");
  $("#modal-img-coffee").addClass("hidden");
  $("#modal-img-poster").addClass("hidden");
  $("#modal-img-coffee").removeClass("hidden");
  $("#modal-caption").removeClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

$("#thumb-poster").on("click", function() { // ← click event

  // ↓ action snippets ↓
  $("#modal-overlay").removeClass("hidden");
  $("#modal-img-hackathon").addClass("hidden");
  $("#modal-img-library").addClass("hidden");
  $("#modal-img-coffee").addClass("hidden");
  $("#modal-img-poster").addClass("hidden");
  $("#modal-img-poster").removeClass("hidden");
  $("#modal-caption").removeClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

$("#close-x-button").on("click", function() { // ← click event

  // ↓ action snippets ↓
  $("#modal-overlay").addClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

// Hamburger navigation interactivity (all pages)

$("#nav-button").on("click", function() { // ← click event

  // ↓ action snippets ↓
  if ($("#nav-menu").hasClass("hidden")) { // ← element has css class

    // ↓ action snippets (class on element) ↓
    $("#nav-menu").removeClass("hidden");
    // ↑ action snippets (class on element) ↑

  } else { // ← element has css class

    // ↓ action snippets (class not on element) ↓
    $("#nav-menu").addClass("hidden");
    // ↑ action snippets (class not on element) ↑

  } // ← element has css class
  // ↑ action snippets ↑

}); // ← click event

$(document).ready(function() { // ← page ready event

  // ↓ action snippets ↓
  if (window.matchMedia("(max-width: 699px)").matches) { // ← get browser width

    // ↓ action snippets (< width) ↓
    $("#nav-menu").addClass("hidden");
    // ↑ action snippets (< width) ↑

  } else { // ← get browser width

    // ↓ action snippets (> width) ↓
    $("#nav-menu").removeClass("hidden");
    // ↑ action snippets (> width) ↑

  } // ← get browser width
  // ↑ action snippets ↑

}); // ← page ready event

$(window).on("resize", function() { // ← resize browser window event

  // ↓ action snippets ↓
  if (window.matchMedia("(max-width: 699px)").matches) { // ← get browser width

    // ↓ action snippets (< width) ↓
    $("#nav-menu").addClass("hidden");
    // ↑ action snippets (< width) ↑

  } else { // ← get browser width

    // ↓ action snippets (> width) ↓
    $("#nav-menu").removeClass("hidden");
    // ↑ action snippets (> width) ↑

  } // ← get browser width
  // ↑ action snippets ↑

}); // ← resize browser window event
