// Deployments maps: show the name of a shaded department or region next to the pointer (labels come from data/deployments.yaml)
document.querySelectorAll(".deploy-map").forEach(function (figure) {
  var tip = figure.querySelector(".deploy-map__tip");
  figure.querySelectorAll("path[data-label]").forEach(function (shape) {
    shape.addEventListener("pointermove", function (event) {
      var box = figure.getBoundingClientRect();
      tip.textContent = shape.dataset.label;
      tip.style.left = event.clientX - box.left + "px";
      tip.style.top = event.clientY - box.top + "px";
      tip.hidden = false;
    });
    shape.addEventListener("pointerleave", function () {
      tip.hidden = true;
    });
  });
});

// Country list: show the map of the picked country
var pick = document.querySelector(".deploy-pick");
if (pick) {
  pick.hidden = false;
  pick.addEventListener("change", function (event) {
    document.querySelectorAll(".deploy-map").forEach(function (figure) {
      figure.hidden = figure.dataset.country !== event.target.value;
    });
  });
}
