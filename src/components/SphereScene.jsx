import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function SphereScene() {
  const mountRef = useRef(null);

  const sphereRef = useRef(null);
  const axisRef = useRef("x");

  const baseQuat = useRef(new THREE.Quaternion());
  const targetQuat = useRef(new THREE.Quaternion());

  const [axis, setAxis] = useState("x");
  const [tValue, setTValue] = useState(0);

  // keep axis updated
  useEffect(() => {
    axisRef.current = axis;
  }, [axis]);

  useEffect(() => {
    // ================= SCENE =================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // ================= LIGHT =================
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 2);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);

    // ================= SPHERE =================
    const geometry = new THREE.SphereGeometry(1, 32, 32);

    const material = new THREE.MeshStandardMaterial({
      color: "red",
      wireframe: true,
    });

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    sphereRef.current = sphere;

    // world axes (fixed)
    const axesHelper = new THREE.AxesHelper(2);
    scene.add(axesHelper);

    // store base rotation
    baseQuat.current.copy(sphere.quaternion);

    const clock = new THREE.Clock();

    const getAxis = (a) => {
      if (a === "x") return new THREE.Vector3(1, 0, 0);
      if (a === "y") return new THREE.Vector3(0, 1, 0);
      return new THREE.Vector3(0, 0, 1);
    };

    // ================= ANIMATION =================
    const animate = () => {
      requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const speed = delta * 1.5;

      const axisVec = getAxis(axisRef.current);

      const increment = new THREE.Quaternion().setFromAxisAngle(
        axisVec,
        speed
      );

      targetQuat.current.multiplyQuaternions(
        increment,
        targetQuat.current
      );

      sphere.quaternion.slerp(targetQuat.current, 0.08);

      renderer.render(scene, camera);
    };

    animate();

    // resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  // ================= LERP COLOR =================
  const handleColorChange = (e) => {
    const t = parseFloat(e.target.value);
    setTValue(t);

    if (!sphereRef.current) return;

    const c1 = new THREE.Color("red");
    const c2 = new THREE.Color("blue");

    c1.lerp(c2, t);

    sphereRef.current.material.color = c1;
  };

  return (
    <div ref={mountRef} style={{ width: "100vw", height: "100vh" }}>
      {/* AXIS BUTTONS */}
      <div
        style={{
          position: "absolute",
          top: 20,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          zIndex: 10,
        }}
      >
        {["x", "y", "z"].map((a) => (
          <button
            key={a}
            onClick={() => setAxis(a)}
            style={{
              padding: "10px 20px",
              background: axis === a ? "black" : "white",
              color: axis === a ? "white" : "black",
            }}
          >
            {a.toUpperCase()}
          </button>
        ))}
      </div>

      {/* COLOR + LERP UI */}
      <div
        style={{
          position: "absolute",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          color: "white",
          background: "rgba(0,0,0,0.6)",
          padding: "10px",
          borderRadius: "10px",
          width: "200px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <span>LERP</span>
          <span>t: {tValue.toFixed(2)}</span>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={tValue}
          onChange={handleColorChange}
          className="color-slider"
        />
      </div>
    </div>
  );
}