import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Text } from "@react-three/drei";

function Desk() {
  return (
    <group>
      <mesh position={[0, -1, 0]} castShadow receiveShadow>
        <boxGeometry args={[7, 0.3, 3.5]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.4} />
      </mesh>

      {[
        [-2.8, 1.2],
        [2.8, 1.2],
        [-2.8, -1.2],
        [2.8, -1.2],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, -2, z]} castShadow>
          <boxGeometry args={[0.3, 2, 0.3]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
    </group>
  );
}

function Monitor({ onClick }) {
  return (
    <group position={[0, 0.9, -0.5]} onClick={onClick}>
      {/* Bezel */}
      <RoundedBox args={[4, 2.4, 0.15]} radius={0.05} castShadow>
        <meshStandardMaterial color="#0a0a0a" roughness={0.3} />
      </RoundedBox>

      {/* Glowing screen */}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[3.7, 2.1]} />
        <meshStandardMaterial
          color="#0d1117"
          emissive="#0d1a26"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Terminal text */}
      <Text
        position={[-1.7, 0.9, 0.1]}
        fontSize={0.11}
        color="#4ade80"
        anchorX="left"
        anchorY="top"
        maxWidth={3.5}
        lineHeight={1.5}
      >
        {`stiffen@linux:~$ neofetch

OS:      Arch Linux x86_64
Kernel:  6.9.2-arch1-1
Shell:   zsh
WM:      Hyprland

stiffen@linux:~$ █`}
      </Text>

      {/* Screen glow — lights up the desk and keyboard */}
      <pointLight position={[0, 0, 1]} color="#38bdf8" intensity={4} distance={4} />

      {/* Stand + base */}
      <mesh position={[0, -1.45, 0]} castShadow>
        <boxGeometry args={[0.25, 0.5, 0.25]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
      <RoundedBox args={[1.5, 0.12, 0.7]} radius={0.04} position={[0, -1.65, 0]} castShadow>
        <meshStandardMaterial color="#222222" />
      </RoundedBox>
    </group>
  );
}

function Keyboard() {
  return (
    <group position={[0, -0.75, 0.8]} rotation={[-0.05, 0, 0]}>
      <RoundedBox args={[3.2, 0.15, 1]} radius={0.04} castShadow receiveShadow>
        <meshStandardMaterial color="#111111" />
      </RoundedBox>

      {Array.from({ length: 30 }).map((_, i) => {
        const row = Math.floor(i / 10);
        const col = i % 10;
        return (
          <RoundedBox
            key={i}
            args={[0.2, 0.08, 0.18]}
            radius={0.02}
            position={[-1.35 + col * 0.3, 0.12, -0.3 + row * 0.3]}
            castShadow
          >
            <meshStandardMaterial color="#3a3a3a" />
          </RoundedBox>
        );
      })}
    </group>
  );
}

function Mouse() {
  return (
    <group position={[2, -0.72, 0.8]} rotation={[-0.08, 0, 0]}>
      <RoundedBox args={[0.5, 0.22, 0.8]} radius={0.1} castShadow>
        <meshStandardMaterial color="#20242a" roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.12, 0.02]}>
        <boxGeometry args={[0.06, 0.025, 0.18]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, 0.12, 0.2]}>
        <boxGeometry args={[0.08, 0.025, 0.12]} />
        <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

function GamingTower() {
  return (
    <group position={[-4.2, -1.85, -0.1]}>
      <RoundedBox args={[1.5, 2.3, 1.55]} radius={0.08} castShadow receiveShadow>
        <meshStandardMaterial color="#11151b" roughness={0.3} metalness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.05, 0.8]}>
        <planeGeometry args={[1.18, 1.75]} />
        <meshStandardMaterial
          color="#08111d"
          transparent
          opacity={0.8}
          emissive="#102a45"
          emissiveIntensity={0.8}
        />
      </mesh>
      {[
        [-0.3, 0.48, "#22d3ee"],
        [0.3, 0.48, "#a855f7"],
        [-0.3, -0.42, "#a855f7"],
        [0.3, -0.42, "#22d3ee"],
      ].map(([x, y, color], index) => (
        <group key={index} position={[x, y, 0.84]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.035, 12, 24]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          </mesh>
          <pointLight color={color} intensity={0.5} distance={1.5} />
        </group>
      ))}
      <mesh position={[0, -0.82, 0.84]}>
        <boxGeometry args={[0.7, 0.06, 0.03]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function Plant() {
  return (
    <group position={[4.5, -2.55, -2.8]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.5, 0.38, 0.7, 24]} />
        <meshStandardMaterial color="#b66f42" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.5, 12]} />
        <meshStandardMaterial color="#47734a" roughness={0.9} />
      </mesh>
      {[
        [-0.35, 1.05, 0, 0.15, 0.45, 0.08],
        [0.35, 1.2, 0, -0.15, 0.45, 0.08],
        [-0.25, 1.65, 0, 0.2, 0.4, 0.08],
        [0.28, 1.85, 0, -0.2, 0.42, 0.08],
      ].map(([x, y, z, rotationX, scaleY, scaleZ], index) => (
        <mesh
          key={index}
          position={[x, y, z]}
          rotation={[rotationX, 0, x > 0 ? -0.35 : 0.35]}
          scale={[1, scaleY, scaleZ]}
          castShadow
        >
          <sphereGeometry args={[0.7, 16, 12]} />
          <meshStandardMaterial color="#4f8a52" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function WallFrame() {
  return (
    <group position={[-4.3, 1.7, -3.86]}>
      <mesh position={[0, 0, -0.04]} castShadow>
        <boxGeometry args={[3.2, 2, 0.12]} />
        <meshStandardMaterial color="#111827" roughness={0.25} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[2.85, 1.65]} />
        <meshStandardMaterial color="#071522" emissive="#061d32" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, -0.7, 0.08]}>
        <boxGeometry args={[2.25, 0.045, 0.03]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-1.42, 0.65, 0.08]}>
        <boxGeometry args={[0.35, 0.045, 0.03]} />
        <meshStandardMaterial color="#d946ef" emissive="#a21caf" emissiveIntensity={2} />
      </mesh>
      <mesh position={[1.42, -0.65, 0.08]}>
        <boxGeometry args={[0.35, 0.045, 0.03]} />
        <meshStandardMaterial color="#d946ef" emissive="#a21caf" emissiveIntensity={2} />
      </mesh>
      <Text
        position={[0, 0.18, 0.09]}
        fontSize={0.43}
        color="#e0f2fe"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
      >
        STIFFEN
      </Text>
      <Text
        position={[0, -0.34, 0.09]}
        fontSize={0.12}
        color="#67e8f9"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        Web Developer / IT Support
      </Text>
      <pointLight position={[0, 0, 0.5]} color="#22d3ee" intensity={1.5} distance={3} />
    </group>
  );
}

function LanguageFrame({ side, language, color, position }) {
  const isLeft = side === "left";

  return (
    <group
      position={[isLeft ? -10.77 : 10.77, position[0], position[1]]}
      rotation={[0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0]}
    >
      <mesh>
        <boxGeometry args={[2.5, 1.35, 0.12]} />
        <meshStandardMaterial color="#17212b" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[2.15, 1.05]} />
        <meshStandardMaterial color="#09131f" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.42, 0.1]}>
        <boxGeometry args={[1.55, 0.045, 0.03]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
      </mesh>
      <Text
        position={[0, 0, 0.1]}
        fontSize={0.25}
        color={color}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        {language}
      </Text>
    </group>
  );
}

function Room() {
  return (
    <>
      <mesh position={[0, -3.1, 0]} receiveShadow>
        <boxGeometry args={[22, 0.2, 18]} />
        <meshStandardMaterial color="#313844" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1, -4]} receiveShadow>
        <boxGeometry args={[22, 8, 0.2]} />
        <meshStandardMaterial color="#182333" roughness={0.92} />
      </mesh>

      {/* Office wall trim and panel seams */}
      <mesh position={[0, -2.35, -3.86]} receiveShadow>
        <boxGeometry args={[22, 0.18, 0.12]} />
        <meshStandardMaterial color="#3f4b5c" roughness={0.8} />
      </mesh>
      {[-3, 0, 3].map((x) => (
        <mesh key={x} position={[x, 1, -3.86]} receiveShadow>
          <boxGeometry args={[0.06, 6.7, 0.08]} />
          <meshStandardMaterial color="#344155" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[-10.9, 1, 0]} receiveShadow>
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial color="#202a3a" roughness={0.9} />
      </mesh>
      <mesh position={[10.9, 1, 0]} receiveShadow>
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial color="#202a3a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 5, 0]} receiveShadow>
        <boxGeometry args={[22, 0.2, 18]} />
        <meshStandardMaterial color="#101722" roughness={0.95} />
      </mesh>

      <Plant />
      <WallFrame />
      <LanguageFrame side="left" language="LARAVEL" color="#f97316" position={[3, -2.6]} />
      <LanguageFrame side="left" language="MYSQL" color="#38bdf8" position={[1.35, -2.6]} />
      <LanguageFrame side="left" language="PHP" color="#a78bfa" position={[3, 0.1]} />
      <LanguageFrame side="left" language="NODE.JS" color="#84cc16" position={[1.35, 0.1]} />
      <LanguageFrame side="right" language="HTML" color="#fb923c" position={[3, -2.6]} />
      <LanguageFrame side="right" language="CSS" color="#60a5fa" position={[1.35, -2.6]} />
      <LanguageFrame side="right" language="REACT" color="#22d3ee" position={[3, 0.1]} />
      <LanguageFrame side="right" language="JAVASCRIPT" color="#facc15" position={[1.35, 0.1]} />

      {/* Warm office pendant light */}
      <mesh position={[0, 4.7, -1]}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#8b8175" roughness={0.7} />
      </mesh>
      <mesh position={[0, 4.35, -1]}>
        <coneGeometry args={[0.55, 0.3, 32]} />
        <meshStandardMaterial color="#d9a441" emissive="#6b4510" emissiveIntensity={0.25} />
      </mesh>
      <pointLight position={[0, 4.15, -1]} color="#ffd58a" intensity={18} distance={8} />
    </>
  );
}

export default function DesktopScene({ onMonitorClick }) {
  return (
    <Canvas shadows="percentage" camera={{ position: [0, 1.5, 9.5], fov: 45 }}>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      <pointLight position={[-4, 3, 2]} color="#b8c7ff" intensity={8} distance={10} />
      <pointLight position={[4, 2, -2]} color="#a9e8ff" intensity={6} distance={8} />

      <Room />
      <Desk />
      <Monitor onClick={onMonitorClick} />
      <Keyboard />
      <Mouse />
      <GamingTower />

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        target={[0, 0, 0]}
        minAzimuthAngle={-Math.PI / 5}
        maxAzimuthAngle={Math.PI / 5}
        minPolarAngle={Math.PI / 2.05}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
