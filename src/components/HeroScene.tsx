import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { heroApps } from "../data/site";

const accents = ["#4F8CFF", "#22D3EE", "#8B5CF6", "#60A5FA", "#38BDF8", "#818CF8", "#34D399", "#67E8F9"];

function createLabelTexture(label: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle dark glass card surface
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "rgba(15, 23, 42, 0.96)");
  grad.addColorStop(1, "rgba(11, 18, 32, 0.98)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, 34);
  ctx.fill();

  // Crisp subtle border
  ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Glowing accent dot
  ctx.save();
  ctx.shadowColor = accent;
  ctx.shadowBlur = 18;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(64, canvas.height / 2, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Crisp label text
  ctx.fillStyle = "#F8FAFC";
  ctx.font = "600 44px Inter, system-ui, -apple-system, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 96, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function CoreAssembly() {
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shell.current) {
      shell.current.rotation.y += delta * 0.24;
      shell.current.rotation.x = Math.sin(t * 0.45) * 0.22;
    }
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.34;
      outerRing.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.5) * 0.08;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.42;
      innerRing.current.rotation.y = Math.PI * 0.24 + Math.cos(t * 0.45) * 0.1;
    }
  });

  return (
    <group>
      {/* Volumetric glow halo */}
      <mesh scale={1.6}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.1} depthWrite={false} />
      </mesh>

      {/* Geodesic wireframe shell */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color="#60A5FA" emissive="#2563EB" emissiveIntensity={1.0} wireframe transparent opacity={0.58} />
      </mesh>

      {/* Inner glowing core */}
      <mesh>
        <sphereGeometry args={[0.46, 48, 48]} />
        <meshPhysicalMaterial
          color="#93C5FD"
          emissive="#3B82F6"
          emissiveIntensity={1.15}
          roughness={0.15}
          metalness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Tilted orbital rings */}
      <mesh ref={outerRing} rotation={[Math.PI * 0.35, 0.2, 0]}>
        <torusGeometry args={[1.38, 0.014, 16, 120]} />
        <meshStandardMaterial color="#38BDF8" emissive="#22D3EE" emissiveIntensity={0.85} transparent opacity={0.8} />
      </mesh>

      <mesh ref={innerRing} rotation={[-Math.PI * 0.28, -0.4, 0]}>
        <torusGeometry args={[1.18, 0.011, 16, 100]} />
        <meshStandardMaterial color="#818CF8" emissive="#6366F1" emissiveIntensity={0.75} transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

function DataPulse({ to, color, offset }: { to: [number, number, number]; color: string; offset: number }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const endVec = useMemo(() => new THREE.Vector3(...to), [to]);

  const line = useMemo(() => {
    const mid = endVec.clone().multiplyScalar(0.5);
    mid.y += 0.2;
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), mid, endVec);
    const points = curve.getPoints(32);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.36 });
    return { obj: new THREE.Line(geometry, material), curve };
  }, [endVec, color]);

  useEffect(() => {
    return () => {
      line.obj.geometry.dispose();
      (line.obj.material as THREE.Material).dispose();
    };
  }, [line]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = ((state.clock.elapsedTime * 0.42 + offset) % 1 + 1) % 1;
    const pos = line.curve.getPoint(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <primitive object={line.obj} />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function ModuleNode({
  name,
  color,
  position,
  index,
}: {
  name: string;
  color: string;
  position: [number, number, number];
  index: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useMemo(() => createLabelTexture(name, color), [name, color]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.lookAt(state.camera.position);
  });

  return (
    <group position={position}>
      <Float speed={1.5 + (index % 3) * 0.28} rotationIntensity={0.06} floatIntensity={0.18}>
        <group ref={groupRef}>
          <RoundedBox args={[1.38, 0.52, 0.06]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#0F172A"
              roughness={0.25}
              metalness={0.45}
              clearcoat={0.7}
              transparent
              opacity={0.94}
            />
          </RoundedBox>
          {texture ? (
            <mesh position={[0, 0, 0.034]}>
              <planeGeometry args={[1.34, 0.5]} />
              <meshBasicMaterial map={texture} transparent />
            </mesh>
          ) : null}
        </group>
      </Float>
    </group>
  );
}

function Scene() {
  const rig = useRef<THREE.Group>(null);

  const particles = useMemo(() => {
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.8 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      positions[i * 3 + 1] = Math.sin(phi) * radius * 0.75;
      positions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * radius;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: "#93C5FD",
      size: 0.03,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    return new THREE.Points(geometry, material);
  }, []);

  useEffect(() => {
    return () => {
      particles.geometry.dispose();
      (particles.material as THREE.Material).dispose();
    };
  }, [particles]);

  const panels = useMemo(
    () =>
      heroApps.map((name, index) => {
        const angle = (index / heroApps.length) * Math.PI * 2;
        const radiusX = 2.28;
        const radiusZ = 1.68;
        const y = Math.sin(angle) * 0.76 + (index % 2 === 0 ? 0.14 : -0.14);
        return {
          name,
          color: accents[index % accents.length],
          position: [Math.cos(angle) * radiusX, y, Math.sin(angle) * radiusZ] as [number, number, number],
          offset: index / heroApps.length,
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    if (!rig.current) return;
    const targetY = state.clock.elapsedTime * 0.18 + state.pointer.x * 0.38;
    const targetX = 0.1 + state.pointer.y * -0.18;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, targetY, 3.5, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX, 3.5, delta);
    particles.rotation.y += delta * 0.035;
    particles.rotation.x += delta * 0.01;
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[3.5, 2.5, 4.5]} intensity={35} color="#4F8CFF" />
      <pointLight position={[-3.5, -2.5, 2.5]} intensity={20} color="#22D3EE" />
      <pointLight position={[0, 3, -3]} intensity={14} color="#8B5CF6" />
      <primitive object={particles} />
      <group ref={rig}>
        <CoreAssembly />
        {panels.map((panel) => (
          <DataPulse key={`${panel.name}-beam`} to={panel.position} color={panel.color} offset={panel.offset} />
        ))}
        {panels.map((panel, index) => (
          <ModuleNode
            key={panel.name}
            name={panel.name}
            color={panel.color}
            position={panel.position}
            index={index}
          />
        ))}
      </group>
    </>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.3, 8.6], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Three-dimensional view of the SolveX ERP core connected to application modules"
    >
      <Scene />
    </Canvas>
  );
}
