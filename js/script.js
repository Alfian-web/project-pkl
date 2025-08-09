document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("ornaments");

  const ornamentTypes = [
    "circle",
    "square",
    "triangle",
    "electricity",
    "wifi",
    "tv",
    "antenna",
  ];

  const ORNAMENT_COUNT = 30;
  const ornaments = [];

  // Create ornament elements with random initial position and velocity
  for (let i = 0; i < ORNAMENT_COUNT; i++) {
    const type = ornamentTypes[i % ornamentTypes.length];
    const ornament = createOrnament(type);

    ornament.style.left = Math.random() * (window.innerWidth - 50) + "px";
    ornament.style.top = Math.random() * (window.innerHeight - 50) + "px";

    const velocity = {
      x: (Math.random() - 0.5) * 0.5, // slower movement for smoothness
      y: (Math.random() - 0.5) * 0.5,
    };

    container.appendChild(ornament);
    ornaments.push({ el: ornament, velocity, type });

    makeDraggable(ornament);
  }

  // Ornament creation helper
  function createOrnament(type) {
    const div = document.createElement("div");
    div.classList.add("ornament");

    switch (type) {
      case "circle":
        div.classList.add("ornament-circle");
        break;
      case "square":
        div.classList.add("ornament-square");
        break;
      case "triangle":
        div.classList.add("ornament-triangle");
        break;
      case "electricity":
        div.classList.add("ornament-electricity");
        break;
      case "wifi":
        div.classList.add("ornament-wifi");
        const innerDiv = document.createElement("div"); // For 3rd arc on wifi
        div.appendChild(innerDiv);
        break;
      case "tv":
        div.classList.add("ornament-tv");
        break;
      case "antenna":
        div.classList.add("ornament-antenna");
        break;
    }
    return div;
  }

  // Animate floating
  function animate() {
    ornaments.forEach(({ el, velocity }) => {
      let left = parseFloat(el.style.left);
      let top = parseFloat(el.style.top);

      // Jika sedang diseret (drag), skip
      if (el.classList.contains("dragging")) return;

      left += velocity.x;
      top += velocity.y;

      // Boundary check
      if (left < 0) velocity.x = Math.abs(velocity.x);
      else if (left > window.innerWidth - el.offsetWidth)
        velocity.x = -Math.abs(velocity.x);

      if (top < 0) velocity.y = Math.abs(velocity.y);
      else if (top > window.innerHeight - el.offsetHeight)
        velocity.y = -Math.abs(velocity.y);

      el.style.left = left + "px";
      el.style.top = top + "px";
    });
    requestAnimationFrame(animate);
  }

  animate();

  // Hero text reveal animation
  const heroText = document.querySelector(".hero-text");
  setTimeout(() => {
    heroText.style.opacity = "1";
  }, 300);

  // Drag-and-drop implementation with mouse and touch support
  function makeDraggable(el) {
    let offsetX, offsetY;
    let dragging = false;

    function onPointerDown(e) {
      dragging = true;
      el.classList.add("dragging");
      const rect = el.getBoundingClientRect();

      if (e.type === "touchstart") {
        offsetX = e.touches[0].clientX - rect.left;
        offsetY = e.touches[0].clientY - rect.top;
      } else {
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
      }

      document.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerup", onPointerUp);
      e.preventDefault();
    }

    function onPointerMove(e) {
      if (!dragging) return;

      let clientX, clientY;
      if (e.type === "touchmove") {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      let left = clientX - offsetX;
      let top = clientY - offsetY;

      // Keep inside viewport
      left = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, left));
      top = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, top));

      el.style.left = left + "px";
      el.style.top = top + "px";
    }

    function onPointerUp() {
      dragging = false;
      el.classList.remove("dragging");
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerUp);
    }

    el.addEventListener("pointerdown", onPointerDown);
  }
});
