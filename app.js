const menuItems = [
  {
    title: "林黛玉",
    work: "《红楼梦》",
    traits: "敏感、多愁善感、聪慧，表达含蓄但情绪细腻。",
    description: "点击下方 bubble 进入林黛玉问答主流程页面。",
    image: "./assets/lindaiyu-avatar-circle.png",
  },
];

const sphereStage = document.getElementById("sphereStage");
const sphereScene = document.getElementById("sphereScene");
const faceTitle = document.getElementById("faceTitle");
const faceDescription = document.getElementById("faceDescription");
const actionButton = document.getElementById("actionButton");
const stageHint = document.getElementById("stageHint");
const activeTitle = document.getElementById("activeTitle");
const activeTraits = document.getElementById("activeTraits");
const activeDescription = document.getElementById("activeDescription");
const activeWork = document.getElementById("activeWork");

const pointCount = 42;
const spherePoints = createSpherePoints(pointCount);
const discElements = [];

const state = {
  rotationX: -0.16,
  rotationY: 0.48,
  velocityX: 0,
  velocityY: 0,
  dragging: false,
  pointerId: null,
  downX: 0,
  downY: 0,
  lastX: 0,
  lastY: 0,
  moved: false,
  spread: 0,
  spreadPulse: 0,
  activePointIndex: 0,
  activeItemIndex: 0,
  lastTimestamp: 0,
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(from, to, factor) {
  return from + (to - from) * factor;
}

function createSpherePoints(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const t = count === 1 ? 0.5 : index / (count - 1);
    const y = 1 - t * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;

    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }

  return points;
}

function rotatePoint(point, rotationX, rotationY) {
  const cosY = Math.cos(rotationY);
  const sinY = Math.sin(rotationY);
  const x1 = point.x * cosY + point.z * sinY;
  const z1 = -point.x * sinY + point.z * cosY;

  const cosX = Math.cos(rotationX);
  const sinX = Math.sin(rotationX);
  const y2 = point.y * cosX - z1 * sinX;
  const z2 = point.y * sinX + z1 * cosX;

  return {
    x: x1,
    y: y2,
    z: z2,
  };
}

function buildDiscs() {
  spherePoints.forEach((_, index) => {
    const item = menuItems[index % menuItems.length];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sphere-disc";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `${item.title} ${item.work}`);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `${item.title} 圆形角色面`;

    button.appendChild(image);
    sphereScene.appendChild(button);
    discElements.push(button);

    button.addEventListener("click", (event) => {
      if (state.moved) {
        event.preventDefault();
        return;
      }

      state.spreadPulse = 0;
      if (item.title === "林黛玉") {
        window.location.href = "./lindaiyu.html";
      } else {
        stageHint.textContent = "当前 demo 仅开放林黛玉主流程入口";
      }
    });
  });
}

function setOverlayMoving(isMoving) {
  faceTitle.classList.toggle("active", !isMoving);
  faceTitle.classList.toggle("inactive", isMoving);
  faceDescription.classList.toggle("active", !isMoving);
  faceDescription.classList.toggle("inactive", isMoving);
  actionButton.classList.toggle("active", !isMoving);
  actionButton.classList.toggle("inactive", isMoving);
}

function updateActiveContent() {
  const item = menuItems[state.activeItemIndex];
  activeTitle.textContent = item.title;
  activeTraits.textContent = item.traits;
  activeDescription.textContent = item.description;
  activeWork.textContent = item.work;
}

function renderFrame() {
  const bounds = sphereScene.getBoundingClientRect();
  const width = bounds.width;
  const height = bounds.height;
  const centerX = width / 2;
  const centerY = height / 2 + 18;
  const shellRadius = Math.min(width, height) * 0.27;
  const focusSize = clamp(Math.min(width, height) * 0.46, 280, 520);

  const transformed = spherePoints.map((point) => rotatePoint(point, state.rotationX, state.rotationY));

  let frontIndex = 0;
  let frontZ = -Infinity;
  transformed.forEach((point, index) => {
    if (point.z > frontZ) {
      frontZ = point.z;
      frontIndex = index;
    }
  });

  state.activePointIndex = frontIndex;
  state.activeItemIndex = frontIndex % menuItems.length;
  updateActiveContent();

  const sortedIndices = transformed
    .map((point, index) => ({ index, z: point.z }))
    .sort((a, b) => a.z - b.z)
    .map((item) => item.index);

  sortedIndices.forEach((index, order) => {
    discElements[index].style.zIndex = String(order + 1);
  });

  transformed.forEach((point, index) => {
    const element = discElements[index];
    const depth = clamp((point.z + 1) / 2, 0, 1);
    const perspective = 0.62 + depth * 0.74;
    const shellX = centerX + point.x * shellRadius * perspective;
    const shellY = centerY + point.y * shellRadius * perspective;
    const shellSize = lerp(58, 146, depth);
    const shellOpacity = lerp(0.12, 1, depth);
    const shellFlatten = clamp(0.14 + Math.abs(point.z) * 0.86, 0.14, 1);
    const tiltX = -point.y * 26;
    const tiltY = point.x * 36;

    let x = shellX;
    let y = shellY;
    let size = shellSize;
    let opacity = shellOpacity * (0.24 + state.spread * 0.76);
    let flatten = shellFlatten;
    let blur = lerp(4, 0, depth);

    if (index === frontIndex) {
      x = lerp(shellX, centerX, 1 - state.spread);
      y = lerp(shellY, centerY + 40, 1 - state.spread);
      size = lerp(shellSize, focusSize, 1 - state.spread);
      opacity = lerp(shellOpacity, 1, 1 - state.spread);
      flatten = lerp(shellFlatten, 1, 1 - state.spread);
      blur = lerp(blur, 0, 1 - state.spread);
    } else {
      size *= lerp(0.22, 1, state.spread);
      opacity *= state.spread;
      y += (1 - state.spread) * 34;
    }

    element.classList.toggle("is-front", index === frontIndex && state.spread < 0.3);
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.opacity = opacity.toFixed(3);
    element.style.filter = `blur(${blur}px) saturate(${lerp(0.72, 1.1, depth)})`;
    element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scaleY(${flatten})`;
  });
}

function animate(timestamp) {
  if (!state.lastTimestamp) {
    state.lastTimestamp = timestamp;
  }

  const delta = timestamp - state.lastTimestamp;
  const timeScale = delta / (1000 / 60);
  state.lastTimestamp = timestamp;

  if (!state.dragging) {
    state.rotationX += state.velocityX * timeScale;
    state.rotationY += state.velocityY * timeScale;
    state.velocityX *= Math.pow(0.93, timeScale);
    state.velocityY *= Math.pow(0.93, timeScale);
  }

  const movement = Math.hypot(state.velocityX, state.velocityY);
  if (state.spreadPulse > 0) {
    state.spreadPulse = Math.max(0, state.spreadPulse - 0.018 * timeScale);
  }

  const spreadTarget = state.dragging || state.spreadPulse > 0 || movement > 0.0015 ? 1 : 0;
  state.spread += (spreadTarget - state.spread) * (state.dragging ? 0.18 : 0.1) * timeScale;
  state.spread = clamp(state.spread, 0, 1);

  const moving = state.dragging || movement > 0.0015 || state.spread > 0.36;
  setOverlayMoving(moving);

  if (state.dragging) {
    stageHint.textContent = "正在拖拽球面角色入口，松手后会自动吸附到最近的正面角色";
  } else if (state.spread > 0.36) {
    stageHint.textContent = "球面已展开，当前不接受滚轮控制，只能继续拖拽";
  } else {
    stageHint.textContent = "点击空白面坍缩成球体，拖拽旋转，松手后自动聚焦正面角色";
  }

  renderFrame();
  window.requestAnimationFrame(animate);
}

function triggerSpreadPulse() {
  state.spreadPulse = 1.2;
}

function handlePointerDown(event) {
  state.dragging = true;
  state.pointerId = event.pointerId;
  state.downX = event.clientX;
  state.downY = event.clientY;
  state.lastX = event.clientX;
  state.lastY = event.clientY;
  state.moved = false;
  sphereScene.classList.add("is-dragging");
  triggerSpreadPulse();

  if (typeof sphereScene.setPointerCapture === "function") {
    try {
      sphereScene.setPointerCapture(event.pointerId);
    } catch (error) {
      // Synthetic pointer events in verification may not support capture.
    }
  }
}

function handlePointerMove(event) {
  if (!state.dragging || event.pointerId !== state.pointerId) {
    return;
  }

  const deltaX = event.clientX - state.lastX;
  const deltaY = event.clientY - state.lastY;

  if (Math.abs(event.clientX - state.downX) > 4 || Math.abs(event.clientY - state.downY) > 4) {
    state.moved = true;
  }

  state.rotationY += deltaX * 0.0065;
  state.rotationX += deltaY * 0.0055;
  state.rotationX = clamp(state.rotationX, -1.25, 1.25);
  state.velocityY = deltaX * 0.00085;
  state.velocityX = deltaY * 0.00072;
  state.lastX = event.clientX;
  state.lastY = event.clientY;
}

function handlePointerUp(event) {
  if (!state.dragging || event.pointerId !== state.pointerId) {
    return;
  }

  state.dragging = false;
  sphereScene.classList.remove("is-dragging");

  if (typeof sphereScene.releasePointerCapture === "function") {
    try {
      sphereScene.releasePointerCapture(event.pointerId);
    } catch (error) {
      // Ignore capture release failures from non-captured synthetic events.
    }
  }

  state.pointerId = null;

  if (!state.moved && event.target === sphereScene) {
    triggerSpreadPulse();
  }
}

function handleActionClick() {
  const item = menuItems[state.activeItemIndex];
  if (item.title === "林黛玉") {
    window.location.href = "./lindaiyu.html";
    return;
  }

  stageHint.textContent = "当前 demo 先只接林黛玉主流程，其他角色后续再开放";
}

buildDiscs();
updateActiveContent();
renderFrame();

if (sphereStage) {
  sphereStage.addEventListener("click", (event) => {
    if (event.target === sphereStage) {
      triggerSpreadPulse();
    }
  });
}

sphereScene.addEventListener("pointerdown", handlePointerDown);
sphereScene.addEventListener("pointermove", handlePointerMove);
sphereScene.addEventListener("pointerup", handlePointerUp);
sphereScene.addEventListener("pointercancel", handlePointerUp);
sphereScene.addEventListener("pointerleave", handlePointerUp);
actionButton.addEventListener("click", handleActionClick);

window.requestAnimationFrame(animate);
