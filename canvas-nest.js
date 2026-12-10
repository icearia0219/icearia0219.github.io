(() => {
  "use strict";

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  canvas.className = "canvas-nest";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  document.body.classList.add("canvas-nest-active");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouseInput = window.matchMedia("(hover: hover) and (pointer: fine)");
  const pointer = { x: 0, y: 0, active: false };
  const lineLevels = 5;

  let width = 0;
  let height = 0;
  let linkRadius = 148;
  let nodes = [];
  let frame = null;
  let previousTime = null;

  function requestDraw() {
    if (frame === null && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const wideScreen = width >= 768;
    linkRadius = wideScreen ? 148 : 124;
    const density = wideScreen ? 7050 : 16500;
    const count = Math.min(235, Math.max(20, Math.round(width * height / density)));
    nodes = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 9 + Math.random() * 17;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: .65 + Math.random() * 1.53,
        opacity: .09 + Math.random() * .21,
      };
    });
    previousTime = null;
    requestDraw();
  }

  function moveNodes(seconds) {
    for (const node of nodes) {
      node.x += node.vx * seconds;
      node.y += node.vy * seconds;
      if (node.x < 0 || node.x > width) {
        node.x = Math.max(0, Math.min(node.x, width));
        node.vx *= -1;
      }
      if (node.y < 0 || node.y > height) {
        node.y = Math.max(0, Math.min(node.y, height));
        node.vy *= -1;
      }
    }
  }

  function drawMesh(maximumOpacity) {
    const paths = Array.from({ length: lineLevels }, () => new Path2D());
    const radiusSquared = linkRadius ** 2;
    for (let index = 0; index < nodes.length; index++) {
      const first = nodes[index];
      for (let next = index + 1; next < nodes.length; next++) {
        const second = nodes[next];
        const distanceSquared = (first.x - second.x) ** 2 + (first.y - second.y) ** 2;
        if (distanceSquared >= radiusSquared) continue;
        const strength = 1 - Math.sqrt(distanceSquared) / linkRadius;
        const level = Math.min(lineLevels - 1, Math.floor(strength * lineLevels));
        const path = paths[level];
        path.moveTo(first.x, first.y);
        path.lineTo(second.x, second.y);
      }
    }
    for (const [index, path] of paths.entries()) {
      context.globalAlpha = maximumOpacity * (index + .5) / lineLevels;
      context.stroke(path);
    }
  }

  function drawPointerLinks(maximumOpacity) {
    for (const node of nodes) {
      const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
      if (distance >= linkRadius) continue;
      context.globalAlpha = maximumOpacity * (1 - distance / linkRadius);
      context.beginPath();
      context.moveTo(pointer.x, pointer.y);
      context.lineTo(node.x, node.y);
      context.stroke();
    }
  }

  function draw(time) {
    frame = null;
    if (document.hidden || !width || !height) return;

    const animate = !reducedMotion.matches;
    const seconds = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, .034);
    previousTime = time;
    if (animate) moveNodes(seconds);

    const dark = document.documentElement.dataset.theme === "dark";
    const color = dark ? "#8aace0" : "#568adb";
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    context.strokeStyle = context.fillStyle = color;
    drawMesh(dark ? .17 : .16);
    if (animate && pointer.active) drawPointerLinks(dark ? .38 : .43);
    for (const node of nodes) {
      context.globalAlpha = node.opacity;
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;

    if (animate) requestDraw();
  }

  function clearPointer() {
    pointer.active = false;
  }

  window.addEventListener("pointermove", event => {
    if (!mouseInput.matches || reducedMotion.matches || event.pointerType === "touch") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
    requestDraw();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", clearPointer);
  window.addEventListener("blur", clearPointer);
  window.addEventListener("resize", resize, { passive: true });
  mouseInput.addEventListener("change", clearPointer);
  reducedMotion.addEventListener("change", () => {
    previousTime = null;
    clearPointer();
    requestDraw();
  });
  document.addEventListener("visibilitychange", () => {
    previousTime = null;
    clearPointer();
    if (document.hidden && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    } else {
      requestDraw();
    }
  });
  new MutationObserver(requestDraw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  resize();
})();
