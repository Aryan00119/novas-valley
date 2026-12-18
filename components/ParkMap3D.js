"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";

export const MODEL_SCALE = 0.2;

export const ZONE_COLORS = {
  Resort: "#a4553f",
  "Sports complex": "#2f6fb3",
  "Water park": "#3aa0d8",
  "Other activities": "#7a5cc0",
  Services: "#6b7280",
  "Site-wide": "#4b8b3b",
  Entrance: "#c0392b",
};

export default function ParkMap3D({
  markers = [],
  markerRefs,
  flyTarget = null,
  zoomLevel = 0.5,
  ambientMotion = true,
  onMeshClick,
  onZoomChange,
  onHudUpdate,
  onMapReady,
  resetTrigger = 0,
}) {
  const containerRef = useRef(null);
  const flyTargetRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const ambientRef = useRef(ambientMotion);
  const markersRef = useRef(markers);
  const onMeshClickRef = useRef(onMeshClick);
  const onZoomChangeRef = useRef(onZoomChange);
  const onHudUpdateRef = useRef(onHudUpdate);
  const onMapReadyRef = useRef(onMapReady);

  useEffect(() => {
    ambientRef.current = ambientMotion;
  }, [ambientMotion]);

  useEffect(() => {
    markersRef.current = markers;
  }, [markers]);

  useEffect(() => {
    onMeshClickRef.current = onMeshClick;
  }, [onMeshClick]);

  useEffect(() => {
    onZoomChangeRef.current = onZoomChange;
  }, [onZoomChange]);

  useEffect(() => {
    onHudUpdateRef.current = onHudUpdate;
  }, [onHudUpdate]);

  useEffect(() => {
    onMapReadyRef.current = onMapReady;
  }, [onMapReady]);

  useEffect(() => {
    if (!flyTarget) return;
    flyTargetRef.current = {
      pos: new THREE.Vector3(...flyTarget.pos),
      target: new THREE.Vector3(...flyTarget.target),
    };
  }, [flyTarget]);

  useEffect(() => {
    if (resetTrigger === 0) return;
    flyTargetRef.current = {
      pos: new THREE.Vector3(-8, 62, 86),
      target: new THREE.Vector3(0, 0, -4),
    };
  }, [resetTrigger]);

  useEffect(() => {
    const controls = controlsRef.current;
    const camera = cameraRef.current;
    if (!controls || !camera) return;

    const minD = 8;
    const maxD = 180;
    const desiredDist = maxD - zoomLevel * (maxD - minD);
    const dir = camera.position.clone().sub(controls.target);
    if (dir.lengthSq() > 0.001) {
      dir.normalize().multiplyScalar(desiredDist);
      camera.position.copy(controls.target).add(dir);
    }
  }, [zoomLevel]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#dbeafe", 0.0016);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.3, 850);
    camera.position.set(-24, 78, 108);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // Physical Daylight Sky Dome
    const sky = new Sky();
    sky.scale.setScalar(1200);
    scene.add(sky);
    const skyUniforms = sky.material.uniforms;
    skyUniforms["turbidity"].value = 4.0;
    skyUniforms["rayleigh"].value = 1.5;
    skyUniforms["mieCoefficient"].value = 0.004;
    skyUniforms["mieDirectionalG"].value = 0.82;
    const sunVec = new THREE.Vector3();
    sunVec.setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(140));
    skyUniforms["sunPosition"].value.copy(sunVec);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.maxPolarAngle = Math.PI * 0.45;
    controls.minPolarAngle = 0.14;
    controls.minDistance = 8;
    controls.maxDistance = 180;
    controls.target.set(0, 0, -4);
    controls.screenSpacePanning = false;
    controlsRef.current = controls;

    flyTargetRef.current = {
      pos: new THREE.Vector3(-8, 62, 86),
      target: new THREE.Vector3(0, 0, -4),
    };

    const cancelFly = () => {
      flyTargetRef.current = null;
    };
    controls.addEventListener("start", cancelFly);

    // Lighting
    const hemiLight = new THREE.HemisphereLight("#e0f2fe", "#65a30d", 1.1);
    hemiLight.position.set(0, 120, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#fff7ed", 1.9);
    sunLight.position.set(85, 115, 70);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 360;
    sunLight.shadow.camera.left = -120;
    sunLight.shadow.camera.right = 120;
    sunLight.shadow.camera.top = 95;
    sunLight.shadow.camera.bottom = -95;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight("#bae6fd", 0.7);
    fillLight.position.set(-70, 50, -60);
    scene.add(fillLight);

    // Load User's 3D GLB Model (/models/nova-valley-resort.glb)
    const modelGroup = new THREE.Group();
    modelGroup.scale.set(MODEL_SCALE, MODEL_SCALE * 0.05, MODEL_SCALE);
    scene.add(modelGroup);

    let hasSignaledReady = false;
    let modelLoaded = false;

    const loader = new GLTFLoader();
    loader.load(
      "/models/nova-valley-resort.glb",
      (gltf) => {
        const root = gltf.scene;
        const boxVec = new THREE.Vector3();
        const box = new THREE.Box3();

        root.traverse((child) => {
          if (child.isMesh) {
            box.setFromObject(child);
            box.getSize(boxVec);
            const isGround = boxVec.x > 400 || boxVec.z > 400;
            child.receiveShadow = true;
            child.castShadow = !isGround;
            if (child.material && child.material.map) {
              child.material.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
            }
          }
        });

        modelGroup.add(root);
        modelLoaded = true;
      },
      undefined,
      (err) => {
        console.error("Failed to load Nova_Valley_Resort_3D.glb:", err);
        modelLoaded = true;
      }
    );

    // Raycast click on GLB meshes (ignoring drags)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downPos = null;

    const handlePointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e) => {
      if (!downPos || !onMeshClickRef.current) return;
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (dist > 6) return; // Dragged to orbit/pan

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(modelGroup.children, true);
      if (!hits.length) return;

      const hit = hits[0];
      let cur = hit.object;
      let matchedName = "";
      while (cur && cur !== modelGroup) {
        if (cur.name) {
          if (/\((\d+)(?:-(\d+))?\)/.test(cur.name) || /parked|car|planter/i.test(cur.name)) {
            matchedName = cur.name;
            break;
          }
        }
        cur = cur.parent;
      }

      onMeshClickRef.current(matchedName, [hit.point.x, hit.point.y, hit.point.z]);
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);

    // Fluffy Drifting 3D Clouds
    const cloudMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.95,
      transparent: true,
      opacity: 0.88,
    });
    const clouds = [
      { x: -64, y: 38, z: -48, s: 3.0 },
      { x: 18, y: 42, z: -56, s: 3.4 },
      { x: 72, y: 36, z: -28, s: 2.8 },
      { x: -38, y: 40, z: 46, s: 2.9 },
    ].map((c) => {
      const cg = new THREE.Group();
      [
        [0, 0, 0, 1.1],
        [1.0, -0.15, 0.2, 0.85],
        [-1.0, -0.2, -0.1, 0.8],
      ].forEach(([px, py, pz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), cloudMat);
        puff.position.set(px, py, pz);
        cg.add(puff);
      });
      cg.scale.setScalar(c.s);
      cg.position.set(c.x, c.y, c.z);
      scene.add(cg);
      return { group: cg, baseX: c.x };
    });

    // Keyboard WASD / Arrow Game Controls
    const pressedKeys = new Set();
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (
        [
          "KeyW", "KeyA", "KeyS", "KeyD",
          "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
          "KeyQ", "KeyE", "ShiftLeft", "ShiftRight",
        ].includes(e.code)
      ) {
        pressedKeys.add(e.code);
        flyTargetRef.current = null;
      }
    };
    const handleKeyUp = (e) => {
      pressedKeys.delete(e.code);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();
    const moveDelta = new THREE.Vector3();
    const projVec = new THREE.Vector3();
    let frameCount = 0;
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (modelLoaded && modelGroup.scale.y < MODEL_SCALE - 0.0005) {
        modelGroup.scale.y = THREE.MathUtils.lerp(
          modelGroup.scale.y,
          MODEL_SCALE,
          1 - Math.exp(-5.5 * dt)
        );
      } else if (modelLoaded && modelGroup.scale.y !== MODEL_SCALE) {
        modelGroup.scale.y = MODEL_SCALE;
      }

      if (ambientRef.current) {
        clouds.forEach((c, idx) => {
          c.group.position.x = c.baseX + Math.sin(elapsed * 0.05 + idx) * 18;
        });
      }

      if (flyTargetRef.current) {
        const lerpAlpha = 1 - Math.exp(-4.8 * dt);
        camera.position.lerp(flyTargetRef.current.pos, lerpAlpha);
        controls.target.lerp(flyTargetRef.current.target, lerpAlpha);
        if (
          camera.position.distanceTo(flyTargetRef.current.pos) < 0.15 &&
          controls.target.distanceTo(flyTargetRef.current.target) < 0.15
        ) {
          flyTargetRef.current = null;
        }
      }

      if (pressedKeys.size > 0) {
        const isSprinting =
          pressedKeys.has("ShiftLeft") || pressedKeys.has("ShiftRight");
        const speed = (isSprinting ? 72 : 36) * dt;

        camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        right.crossVectors(forward, camera.up).normalize();

        moveDelta.set(0, 0, 0);
        if (pressedKeys.has("KeyW") || pressedKeys.has("ArrowUp")) moveDelta.add(forward);
        if (pressedKeys.has("KeyS") || pressedKeys.has("ArrowDown")) moveDelta.sub(forward);
        if (pressedKeys.has("KeyD") || pressedKeys.has("ArrowRight")) moveDelta.add(right);
        if (pressedKeys.has("KeyA") || pressedKeys.has("ArrowLeft")) moveDelta.sub(right);

        if (moveDelta.lengthSq() > 0) {
          moveDelta.normalize().multiplyScalar(speed);
          camera.position.add(moveDelta);
          controls.target.add(moveDelta);
          controls.target.x = THREE.MathUtils.clamp(controls.target.x, -95, 95);
          controls.target.z = THREE.MathUtils.clamp(controls.target.z, -55, 55);
        }

        if (pressedKeys.has("KeyQ")) {
          camera.position.y = Math.max(5, camera.position.y - speed * 0.7);
        }
        if (pressedKeys.has("KeyE")) {
          camera.position.y = Math.min(140, camera.position.y + speed * 0.7);
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (!hasSignaledReady && modelLoaded) {
        hasSignaledReady = true;
        if (onMapReadyRef.current) {
          onMapReadyRef.current();
        }
      }

      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (markerRefs?.current && markersRef.current.length > 0) {
        markersRef.current.forEach((m) => {
          const el = markerRefs.current[m.key];
          if (!el) return;
          projVec.set(m.worldPos[0], m.worldPos[1], m.worldPos[2]);
          projVec.project(camera);
          const isBehind = projVec.z > 1 || projVec.z < -1;
          const sx = (projVec.x * 0.5 + 0.5) * w;
          const sy = (-projVec.y * 0.5 + 0.5) * h;

          if (isBehind || sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
            el.style.opacity = "0";
            el.style.pointerEvents = "none";
          } else {
            el.style.opacity = "";
            el.style.pointerEvents = "";
            el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          }
        });
      }

      frameCount += 1;
      if (frameCount % 8 === 0) {
        if (onHudUpdateRef.current) {
          onHudUpdateRef.current({
            x: Math.round(controls.target.x * 10) / 10,
            z: Math.round(controls.target.z * 10) / 10,
            alt: Math.round(camera.position.y * 10) / 10,
          });
        }
        if (onZoomChangeRef.current) {
          const dist = camera.position.distanceTo(controls.target);
          const norm = THREE.MathUtils.clamp((180 - dist) / (180 - 8), 0, 1);
          onZoomChangeRef.current(norm);
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      controls.removeEventListener("start", cancelFly);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [markerRefs]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Nova Valley Resort Master Concept Plan Map"
    />
  );
}
