import { useEffect, useRef, useState } from "react";
import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";
import {
  OrbitControls,
  RoundedBox,
  Text,
} from "@react-three/drei";
import * as THREE from "three";
import { LoadingScreen } from "../App";

/* =========================================================
   DESKTOP
========================================================= */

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
      <RoundedBox
        args={[4, 2.4, 0.15]}
        radius={0.05}
        castShadow
      >
        <meshStandardMaterial color="#0a0a0a" roughness={0.3} />
      </RoundedBox>

      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[3.7, 2.1]} />
        <meshStandardMaterial
          color="#0d1117"
          emissive="#0d1a26"
          emissiveIntensity={1.5}
        />
      </mesh>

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

      <pointLight
        position={[0, 0, 1]}
        color="#38bdf8"
        intensity={4}
        distance={4}
      />

      <mesh position={[0, -1.45, 0]} castShadow>
        <boxGeometry args={[0.25, 0.5, 0.25]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      <RoundedBox
        args={[1.5, 0.12, 0.7]}
        radius={0.04}
        position={[0, -1.65, 0]}
        castShadow
      >
        <meshStandardMaterial color="#222222" />
      </RoundedBox>
    </group>
  );
}

function Keyboard() {
  return (
    <group
      position={[0, -0.75, 0.8]}
      rotation={[-0.05, 0, 0]}
    >
      <RoundedBox
        args={[3.2, 0.15, 1]}
        radius={0.04}
        castShadow
        receiveShadow
      >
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
            position={[
              -1.35 + col * 0.3,
              0.12,
              -0.3 + row * 0.3,
            ]}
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
    <group
      position={[2, -0.72, 0.8]}
      rotation={[-0.08, 0, 0]}
    >
      <RoundedBox
        args={[0.5, 0.22, 0.8]}
        radius={0.1}
        castShadow
      >
        <meshStandardMaterial
          color="#20242a"
          roughness={0.35}
        />
      </RoundedBox>

      <mesh position={[0, 0.12, 0.02]}>
        <boxGeometry args={[0.06, 0.025, 0.18]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh position={[0, 0.12, 0.2]}>
        <boxGeometry args={[0.08, 0.025, 0.12]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

function GamingTower() {
  return (
    <group position={[-4.2, -1.85, -0.1]}>
      <RoundedBox
        args={[1.5, 2.3, 1.55]}
        radius={0.08}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#11151b"
          roughness={0.3}
          metalness={0.35}
        />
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
        <group
          key={index}
          position={[x, y, 0.84]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.035, 12, 24]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2}
            />
          </mesh>

          <pointLight
            color={color}
            intensity={0.5}
            distance={1.5}
          />
        </group>
      ))}

      <mesh position={[0, -0.82, 0.84]}>
        <boxGeometry args={[0.7, 0.06, 0.03]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}

function GamingChair() {
  // Off to the side so the monitor stays visible, wheels resting on the floor
  return (
    <group position={[1.9, -2.27, 2.9]} rotation={[0, -0.5, 0]}>
      {/* Seat cushion */}
      <RoundedBox
        args={[1.5, 0.35, 1.4]}
        radius={0.12}
        position={[0, 0.4, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#15181f" roughness={0.55} metalness={0.2} />
      </RoundedBox>

      {/* Seat side bolsters */}
      {[-0.62, 0.62].map((x) => (
        <RoundedBox
          key={x}
          args={[0.28, 0.42, 1.4]}
          radius={0.12}
          position={[x, 0.5, 0]}
          castShadow
        >
          <meshStandardMaterial color="#20242e" roughness={0.5} />
        </RoundedBox>
      ))}

      {/* Backrest */}
      <RoundedBox
        args={[1.5, 2.3, 0.32]}
        radius={0.14}
        position={[0, 1.7, -0.6]}
        rotation={[-0.12, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#15181f" roughness={0.55} metalness={0.2} />
      </RoundedBox>

      {/* Backrest side wings */}
      {[-0.6, 0.6].map((x) => (
        <RoundedBox
          key={x}
          args={[0.3, 2.3, 0.44]}
          radius={0.14}
          position={[x, 1.7, -0.55]}
          rotation={[-0.12, 0, 0]}
          castShadow
        >
          <meshStandardMaterial color="#20242e" roughness={0.5} />
        </RoundedBox>
      ))}

      {/* Neon racing stripes on backrest */}
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, 1.75, -0.42]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.08, 1.9, 0.02]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Headrest */}
      <RoundedBox
        args={[0.9, 0.55, 0.3]}
        radius={0.12}
        position={[0, 2.9, -0.5]}
        rotation={[-0.12, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#20242e" roughness={0.5} />
      </RoundedBox>

      {/* Armrests */}
      {[-0.85, 0.85].map((x) => (
        <group key={x}>
          <RoundedBox
            args={[0.28, 0.14, 0.9]}
            radius={0.05}
            position={[x, 0.95, 0.1]}
            castShadow
          >
            <meshStandardMaterial color="#111318" roughness={0.5} />
          </RoundedBox>
          <mesh position={[x, 0.7, 0.1]} castShadow>
            <boxGeometry args={[0.1, 0.4, 0.1]} />
            <meshStandardMaterial color="#2a2f3a" metalness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Gas cylinder */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.9, 16]} />
        <meshStandardMaterial color="#0d0f14" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* 5-star wheeled base */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh
              position={[0, -0.55, 0.45]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.12, 0.9, 0.1]} />
              <meshStandardMaterial color="#1a1d24" metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.62, 0.88]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.12, 16]} />
              <meshStandardMaterial color="#0a0c10" roughness={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Plant() {
  return (
    <group position={[4.5, -2.55, -2.8]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.5, 0.38, 0.7, 24]} />
        <meshStandardMaterial
          color="#b66f42"
          roughness={0.8}
        />
      </mesh>

      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.5, 12]} />
        <meshStandardMaterial
          color="#47734a"
          roughness={0.9}
        />
      </mesh>

      {[
        [-0.35, 1.05, 0, 0.15, 0.45, 0.08],
        [0.35, 1.2, 0, -0.15, 0.45, 0.08],
        [-0.25, 1.65, 0, 0.2, 0.4, 0.08],
        [0.28, 1.85, 0, -0.2, 0.42, 0.08],
      ].map(
        (
          [x, y, z, rotationX, scaleY, scaleZ],
          index
        ) => (
          <mesh
            key={index}
            position={[x, y, z]}
            rotation={[
              rotationX,
              0,
              x > 0 ? -0.35 : 0.35,
            ]}
            scale={[1, scaleY, scaleZ]}
            castShadow
          >
            <sphereGeometry args={[0.7, 16, 12]} />
            <meshStandardMaterial
              color="#4f8a52"
              roughness={0.8}
            />
          </mesh>
        )
      )}
    </group>
  );
}

function WallFrame() {
  return (
    <group position={[-5.3, 1.7, -3.86]}>
      <mesh position={[0, 0, -0.04]} castShadow>
        <boxGeometry args={[3.2, 2, 0.12]} />
        <meshStandardMaterial
          color="#111827"
          roughness={0.25}
          metalness={0.55}
        />
      </mesh>

      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[2.85, 1.65]} />
        <meshStandardMaterial
          color="#071522"
          emissive="#061d32"
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh position={[0, -0.7, 0.08]}>
        <boxGeometry args={[2.25, 0.045, 0.03]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={2}
        />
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

      <pointLight
        position={[0, 0, 0.5]}
        color="#22d3ee"
        intensity={1.5}
        distance={3}
      />
    </group>
  );
}

function LanguageFrame({
  side,
  language,
  color,
  position,
}) {
  const isLeft = side === "left";

  return (
    <group
      position={[
        isLeft ? -10.77 : 10.77,
        position[0],
        position[1],
      ]}
      rotation={[
        0,
        isLeft ? Math.PI / 2 : -Math.PI / 2,
        0,
      ]}
    >
      <mesh>
        <boxGeometry args={[2.5, 1.35, 0.12]} />
        <meshStandardMaterial
          color="#17212b"
          roughness={0.35}
          metalness={0.4}
        />
      </mesh>

      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[2.15, 1.05]} />
        <meshStandardMaterial
          color="#09131f"
          roughness={0.5}
        />
      </mesh>

      <mesh position={[0, -0.42, 0.1]}>
        <boxGeometry args={[1.55, 0.045, 0.03]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
        />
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

/* =========================================================
   DESKTOP ROOM
========================================================= */

function Room() {
  return (
    <>
      <mesh
        position={[0, -3.1, 0]}
        receiveShadow
      >
        <boxGeometry args={[22, 0.2, 18]} />
        <meshStandardMaterial
          color="#313844"
          roughness={0.85}
        />
      </mesh>

      <mesh
        position={[0, 1, -4]}
        receiveShadow
      >
        <boxGeometry args={[22, 8, 0.2]} />
        <meshStandardMaterial
          color="#182333"
          roughness={0.92}
        />
      </mesh>

      <mesh
        position={[0, -2.35, -3.86]}
        receiveShadow
      >
        <boxGeometry args={[22, 0.18, 0.12]} />
        <meshStandardMaterial
          color="#3f4b5c"
          roughness={0.8}
        />
      </mesh>

      {[-3, 0, 3].map((x) => (
        <mesh
          key={x}
          position={[x, 1, -3.86]}
          receiveShadow
        >
          <boxGeometry args={[0.06, 6.7, 0.08]} />
          <meshStandardMaterial
            color="#344155"
            roughness={0.85}
          />
        </mesh>
      ))}

      <mesh
        position={[-10.9, 1, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial
          color="#202a3a"
          roughness={0.9}
        />
      </mesh>

      {/* Right wall */}
      <mesh
        position={[10.9, 1, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial
          color="#202a3a"
          roughness={0.9}
        />
      </mesh>

      <mesh
        position={[0, 5, 0]}
        receiveShadow
      >
        <boxGeometry args={[22, 0.2, 18]} />
        <meshStandardMaterial
          color="#101722"
          roughness={0.95}
        />
      </mesh>

      <Plant />
      <WallFrame />

      <LanguageFrame
        side="left"
        language="LARAVEL"
        color="#f97316"
        position={[3, -1.2]}
      />

      <LanguageFrame
        side="left"
        language="MYSQL"
        color="#38bdf8"
        position={[1.35, -1.2]}
      />

      <LanguageFrame
        side="left"
        language="PHP"
        color="#a78bfa"
        position={[3, 1.6]}
      />

      <LanguageFrame
        side="left"
        language="NODE.JS"
        color="#84cc16"
        position={[1.35, 1.6]}
      />

      {/* Right wall kept clear — only the door remains here */}

      <mesh position={[0, 4.7, -1]}>
        <cylinderGeometry
          args={[0.08, 0.08, 0.5, 16]}
        />
        <meshStandardMaterial
          color="#8b8175"
          roughness={0.7}
        />
      </mesh>

      <mesh position={[0, 4.35, -1]}>
        <coneGeometry args={[0.55, 0.3, 32]} />
        <meshStandardMaterial
          color="#d9a441"
          emissive="#6b4510"
          emissiveIntensity={0.25}
        />
      </mesh>

      <pointLight
        position={[0, 4.15, -1]}
        color="#ffd58a"
        intensity={18}
        distance={8}
      />
    </>
  );
}

/* =========================================================
   DOOR
========================================================= */

function Door({
  onClick,
  museum = false,
}) {
  const glowRef = useRef();
  const framePulseRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Pulsing neon inner panel
    if (glowRef.current) {
      const pulse =
        1.4 + Math.sin(t * 2.2) * 0.6;
      glowRef.current.material.emissiveIntensity =
        hovered ? 3.2 : pulse;
    }

    // Pulsing edge frame glow
    if (framePulseRef.current) {
      const edge =
        2.5 + Math.sin(t * 1.6) * 1.2;
      framePulseRef.current.material.emissiveIntensity =
        hovered ? 6 : edge;
    }
  });

  const accent = museum ? "#c4b5fd" : "#7dd3fc";
  const accentDeep = museum
    ? "#a855f7"
    : "#38bdf8";

  // The face the camera actually sees: museum camera is on +x, desktop on -x.
  const faceX = museum ? 0.205 : -0.205;
  const faceRotY = museum ? Math.PI / 2 : -Math.PI / 2;

  return (
    <group
      position={
        museum
          ? [18.1, 0.3, 0]
          : [10.75, 0.3, 0]
      }
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Outer door frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.4, 5.4, 3.5]} />
        <meshStandardMaterial
          color={hovered ? "#4a5f80" : "#35496a"}
          metalness={0.6}
          roughness={0.3}
          emissive={accent}
          emissiveIntensity={hovered ? 0.6 : 0.35}
        />
      </mesh>

      {/* Camera-facing lit panel so the door reads bright from inside the room */}
      <mesh position={[faceX, 0, 0]}>
        <boxGeometry args={[0.02, 4.9, 3]} />
        <meshStandardMaterial
          color="#1b2c47"
          emissive={accent}
          emissiveIntensity={hovered ? 2.2 : 1.4}
          toneMapped={false}
        />
      </mesh>

      {/* Camera-facing neon strips */}
      {[-0.9, 0.9].map((z) => (
        <mesh key={z} position={[faceX * 1.02, 0, z]}>
          <boxGeometry args={[0.03, 4, 0.1]} />
          <meshStandardMaterial
            color={accentDeep}
            emissive={accent}
            emissiveIntensity={5}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Camera-facing label */}
      <Text
        position={[faceX * 1.07, 1.4, 0]}
        rotation={[0, faceRotY, 0]}
        fontSize={0.34}
        color="#0a1122"
        outlineWidth={0.02}
        outlineColor={accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.14}
      >
        {museum ? "OFFICE" : "MUSEUM"}
      </Text>

      <Text
        position={[faceX * 1.07, -1.7, 0]}
        rotation={[0, faceRotY, 0]}
        fontSize={0.2}
        color={hovered ? "#0a1122" : "#12203a"}
        outlineWidth={0.015}
        outlineColor={hovered ? "#ffffff" : accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        {hovered ? "▸ CLICK TO OPEN ◂" : "CLICK TO OPEN"}
      </Text>

      {/* Glowing frame border (rim light) */}
      <mesh
        ref={framePulseRef}
        position={[0.05, 0, 0]}
      >
        <boxGeometry args={[0.12, 5.1, 3.2]} />
        <meshStandardMaterial
          color={accentDeep}
          emissive={accent}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>

      {/* Dark recess behind the door */}
      <mesh position={[0.02, 0, 0]}>
        <boxGeometry args={[0.16, 4.85, 2.95]} />
        <meshStandardMaterial
          color="#04070c"
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>

      {/* Door panel (static, no animation) */}
      <group
        position={[0, 0, museum ? 1.45 : -1.45]}
      >
        <mesh
          position={[
            0,
            0,
            museum ? -1.45 : 1.45,
          ]}
          castShadow
        >
          <boxGeometry args={[0.22, 4.8, 2.9]} />
          <meshStandardMaterial
            color={hovered ? "#3a4a63" : "#2a3850"}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        {/* Neon inner panel (pulsing) */}
        <mesh
          ref={glowRef}
          position={[
            museum ? -0.13 : 0.13,
            0,
            museum ? -1.45 : 1.45,
          ]}
        >
          <boxGeometry args={[0.04, 4, 2.2]} />
          <meshStandardMaterial
            color="#061421"
            emissive={accent}
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>

        {/* Vertical neon strips on the door */}
        {[-0.85, 0.85].map((z) => (
          <mesh
            key={z}
            position={[
              museum ? -0.14 : 0.14,
              0,
              (museum ? -1.45 : 1.45) + z,
            ]}
          >
            <boxGeometry args={[0.03, 3.6, 0.06]} />
            <meshStandardMaterial
              color={accentDeep}
              emissive={accent}
              emissiveIntensity={4}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Door label */}
        <Text
          position={[
            museum ? -0.18 : 0.18,
            1.35,
            museum ? -1.45 : 1.45,
          ]}
          rotation={[
            0,
            museum ? -Math.PI / 2 : Math.PI / 2,
            0,
          ]}
          fontSize={0.26}
          color={accent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.14}
        >
          {museum ? "OFFICE" : "MUSEUM"}
        </Text>

        {/* Interaction hint — brightens on hover */}
        <Text
          position={[
            museum ? -0.18 : 0.18,
            -1.7,
            museum ? -1.45 : 1.45,
          ]}
          rotation={[
            0,
            museum ? -Math.PI / 2 : Math.PI / 2,
            0,
          ]}
          fontSize={0.16}
          color={hovered ? "#ffffff" : accent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          {hovered ? "▸ CLICK TO OPEN ◂" : "CLICK TO OPEN"}
        </Text>

        {/* Handle */}
        <mesh
          position={[
            museum ? -0.18 : 0.18,
            0,
            (museum ? -1.45 : 1.45) +
              (museum ? -1 : 1),
          ]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <torusGeometry
            args={[0.17, 0.05, 14, 28]}
          />
          <meshStandardMaterial
            color="#e0f7ff"
            emissive={accent}
            emissiveIntensity={6}
            metalness={0.85}
            toneMapped={false}
          />
        </mesh>

        <pointLight
          position={[
            museum ? -0.3 : 0.3,
            0.5,
            museum ? -1.45 : 1.45,
          ]}
          color={accent}
          intensity={hovered ? 6 : 3.5}
          distance={4}
        />
      </group>

      {/* Top neon arch line */}
      <mesh position={[0.05, 2.55, 0]}>
        <boxGeometry args={[0.1, 0.1, 3.2]} />
        <meshStandardMaterial
          color={accentDeep}
          emissive={accent}
          emissiveIntensity={5}
          toneMapped={false}
        />
      </mesh>

      {/* Bottom neon threshold line */}
      <mesh position={[0.05, -2.55, 0]}>
        <boxGeometry args={[0.1, 0.08, 3.2]} />
        <meshStandardMaterial
          color={accentDeep}
          emissive={accent}
          emissiveIntensity={3.5}
          toneMapped={false}
        />
      </mesh>

      {/* Ambient doorway glow */}
      <pointLight
        position={[0.6, 1.5, 0]}
        color={accent}
        intensity={hovered ? 12 : 7}
        distance={7}
      />
      <pointLight
        position={[0.6, -1, 0]}
        color={accent}
        intensity={4}
        distance={5}
      />
    </group>
  );
}

/* =========================================================
   MUSEUM EXHIBITS
========================================================= */

function Exhibit({
  language,
  color,
  position,
  rotation = [0, 0, 0],
  type = "text",
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh castShadow>
        <boxGeometry args={[3.3, 2.8, 0.16]} />
        <meshStandardMaterial
          color="#111827"
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>

      {/* Display */}
      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[2.9, 2.4]} />
        <meshStandardMaterial
          color="#07111c"
          emissive="#061d32"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Logo */}
      {type === "react" ? (
        <group position={[0, 0.25, 0.16]}>
          {[0, Math.PI / 3, -Math.PI / 3].map(
            (rotation, i) => (
              <mesh
                key={i}
                rotation={[0, 0, rotation]}
              >
                <torusGeometry
                  args={[0.5, 0.035, 12, 40]}
                />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={2}
                />
              </mesh>
            )
          )}

          <mesh>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={3}
            />
          </mesh>
        </group>
      ) : type === "js" ? (
        <mesh position={[0, 0.25, 0.16]}>
          <boxGeometry args={[0.9, 0.9, 0.06]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ) : (
        <Text
          position={[0, 0.25, 0.16]}
          fontSize={
            language === "JAVASCRIPT"
              ? 0.38
              : 0.65
          }
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {language === "HTML"
            ? "5"
            : language === "CSS"
            ? "{ }"
            : language === "PHP"
            ? "PHP"
            : language === "LARAVEL"
            ? "L"
            : language === "MYSQL"
            ? "SQL"
            : language === "NODE.JS"
            ? "JS"
            : language}
        </Text>
      )}

      {/* Title */}
      <Text
        position={[0, -0.85, 0.17]}
        fontSize={0.25}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {language}
      </Text>

      {/* Bottom neon */}
      <mesh position={[0, -1.05, 0.16]}>
        <boxGeometry args={[1.8, 0.035, 0.03]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={3}
        />
      </mesh>

      <pointLight
        position={[0, 0, 0.7]}
        color={color}
        intensity={1}
        distance={3}
      />
    </group>
  );
}

/* =========================================================
   MUSEUM ROOM
========================================================= */

function CpuDisplay() {
  const chipRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (chipRef.current) {
      chipRef.current.rotation.y = t * 0.5;
      // Float within the glass case (case center ~ y=1.75)
      chipRef.current.position.y = 1.75 + Math.sin(t * 1.2) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 1.1;
      ringRef.current.position.y = 1.75 + Math.sin(t * 1.2) * 0.1;
    }
  });

  // Centered on the museum floor (floor top ~ y=-3.0)
  return (
    <group position={[26, -3, 0]}>
      {/* Marble-style pedestal base */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.05, 1.25, 0.6, 48]} />
        <meshStandardMaterial
          color="#0e131a"
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* Gold trim band on the pedestal */}
      <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.03, 20, 64]} />
        <meshStandardMaterial
          color="#e9c46a"
          emissive="#b8860b"
          emissiveIntensity={1.4}
          metalness={0.95}
          roughness={0.18}
          toneMapped={false}
        />
      </mesh>

      {/* Polished pedestal top plate */}
      <mesh position={[0, 0.66, 0]} castShadow>
        <cylinderGeometry args={[0.98, 0.98, 0.1, 48]} />
        <meshStandardMaterial
          color="#111a24"
          metalness={0.85}
          roughness={0.12}
        />
      </mesh>

      {/* Glowing retro 90s CPU (floating inside the glass, rotating) */}
      <group ref={chipRef} position={[0, 1.75, 0]}>
        {/* Ceramic chip body */}
        <mesh castShadow>
          <boxGeometry args={[0.85, 0.13, 0.85]} />
          <meshStandardMaterial
            color="#241d14"
            emissive="#3a2a12"
            emissiveIntensity={0.5}
            metalness={0.35}
            roughness={0.45}
          />
        </mesh>

        {/* Gold heat-spreader / die window on top */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.46, 0.03, 0.46]} />
          <meshStandardMaterial
            color="#ffd66b"
            emissive="#ffb020"
            emissiveIntensity={2.2}
            metalness={0.95}
            roughness={0.15}
            toneMapped={false}
          />
        </mesh>

        {/* Glowing core */}
        <mesh position={[0, 0.11, 0]}>
          <boxGeometry args={[0.2, 0.02, 0.2]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={5}
            toneMapped={false}
          />
        </mesh>

        {/* Gold pins on all four sides (PGA style) */}
        {["x", "z"].map((axis) =>
          [-1, 1].map((dir) => (
            <group key={`${axis}${dir}`}>
              {Array.from({ length: 8 }).map((_, i) => {
                const offset = -0.35 + i * 0.1;
                const px = axis === "x" ? dir * 0.46 : offset;
                const pz = axis === "z" ? dir * 0.46 : offset;
                return (
                  <mesh
                    key={i}
                    position={[px, -0.11, pz]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.016, 0.016, 0.13, 8]} />
                    <meshStandardMaterial
                      color="#e9c46a"
                      emissive="#b8860b"
                      emissiveIntensity={1.2}
                      metalness={0.95}
                      roughness={0.2}
                    />
                  </mesh>
                );
              })}
            </group>
          ))
        )}
      </group>

      {/* Orbiting energy ring around the chip */}
      <mesh ref={ringRef} position={[0, 1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.015, 12, 48]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>

      {/* Glass protection case (sits on the pedestal, encloses the CPU) */}
      <mesh position={[0, 1.75, 0]}>
        <boxGeometry args={[1.5, 2.1, 1.5]} />
        <meshPhysicalMaterial
          color="#cdeeff"
          transparent
          opacity={0.1}
          transmission={0.95}
          thickness={0.5}
          roughness={0.02}
          metalness={0}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Slim brass edge frame (vertical rails) */}
      {[
        [0.75, 0.75],
        [-0.75, 0.75],
        [0.75, -0.75],
        [-0.75, -0.75],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 1.75, z]}>
          <boxGeometry args={[0.04, 2.1, 0.04]} />
          <meshStandardMaterial
            color="#e9c46a"
            emissive="#8a6d1f"
            emissiveIntensity={0.8}
            metalness={0.95}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Brass base rim of the glass case */}
      <mesh position={[0, 0.73, 0]}>
        <boxGeometry args={[1.56, 0.06, 1.56]} />
        <meshStandardMaterial
          color="#e9c46a"
          emissive="#8a6d1f"
          emissiveIntensity={0.8}
          metalness={0.95}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Elegant brass top cap */}
      <mesh position={[0, 2.83, 0]}>
        <boxGeometry args={[1.6, 0.08, 1.6]} />
        <meshStandardMaterial
          color="#e9c46a"
          emissive="#8a6d1f"
          emissiveIntensity={1}
          metalness={0.95}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Finial on top */}
      <mesh position={[0, 2.95, 0]}>
        <sphereGeometry args={[0.08, 20, 20]} />
        <meshStandardMaterial
          color="#ffd66b"
          emissive="#ffb020"
          emissiveIntensity={1.6}
          metalness={0.95}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>

      {/* Plaque */}
      <Text
        position={[0, 0.4, 1.28]}
        rotation={[-Math.PI / 2.6, 0, 0]}
        fontSize={0.15}
        color="#0a1122"
        outlineWidth={0.012}
        outlineColor="#e9c46a"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        RETRO CPU — c. 1995
      </Text>

      {/* Spotlight from above */}
      <spotLight
        position={[0, 4.8, 0]}
        angle={0.45}
        penumbra={0.7}
        color="#fff4e0"
        intensity={34}
        distance={10}
        castShadow
      />

      {/* Inner glow light on the chip */}
      <pointLight
        position={[0, 1.75, 0]}
        color="#38bdf8"
        intensity={5}
        distance={3}
      />
    </group>
  );
}

function MuseumRoom() {
  return (
    <group>
      {/* Floor */}
      <mesh
        position={[26, -3.1, 0]}
        receiveShadow
      >
        <boxGeometry args={[16, 0.2, 18]} />
        <meshStandardMaterial
          color="#313844"
          roughness={0.85}
        />
      </mesh>

      {/* Back wall */}
      <mesh
        position={[26, 1, -4]}
        receiveShadow
      >
        <boxGeometry args={[16, 8, 0.2]} />
        <meshStandardMaterial
          color="#182333"
          roughness={0.92}
        />
      </mesh>

      {/* Left wall */}
      <mesh
        position={[18, 1, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial
          color="#202a3a"
          roughness={0.9}
        />
      </mesh>

      {/* Right wall */}
      <mesh
        position={[34, 1, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.2, 8, 18]} />
        <meshStandardMaterial
          color="#202a3a"
          roughness={0.9}
        />
      </mesh>

      {/* Ceiling */}
      <mesh
        position={[26, 5, 0]}
        receiveShadow
      >
        <boxGeometry args={[16, 0.2, 18]} />
        <meshStandardMaterial
          color="#101722"
          roughness={0.95}
        />
      </mesh>

      {/* Museum title */}
      <group position={[26, 3.7, -3.8]}>
        <Text
          fontSize={0.6}
          color="#e0f2fe"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
          maxWidth={14}
        >
          TECH MUSEUM
        </Text>

        <Text
          position={[0, -0.6, 0]}
          fontSize={0.17}
          color="#67e8f9"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          STIFFEN KHRYSTOFFER VINCENT DE CASTRO
        </Text>
      </group>

      {/* Back-wall exhibits (face +z) — HTML, CSS, JAVASCRIPT only */}
      <Exhibit
        language="HTML"
        color="#fb923c"
        type="text"
        position={[21.6, 0.4, -3.78]}
      />

      <Exhibit
        language="CSS"
        color="#60a5fa"
        type="text"
        position={[26, 0.4, -3.78]}
      />

      <Exhibit
        language="JAVASCRIPT"
        color="#facc15"
        type="js"
        position={[30.4, 0.4, -3.78]}
      />

      {/* Centerpiece: glass-protected glowing 90s CPU */}
      <CpuDisplay />

      {/* Museum lights */}
      <pointLight
        position={[26, 4, -2]}
        color="#67e8f9"
        intensity={15}
        distance={10}
      />

      <pointLight
        position={[21, 2, 0]}
        color="#a855f7"
        intensity={7}
        distance={8}
      />

      <pointLight
        position={[31, 2, 0]}
        color="#22d3ee"
        intensity={7}
        distance={8}
      />
    </group>
  );
}

/* =========================================================
   SCENE SWAP (Option B) — snaps camera to the active room
========================================================= */

function CameraRig({ view }) {
  const { camera } = useThree();

  useEffect(() => {
    const x = view === "museum" ? 26 : 0;
    camera.position.set(x, 1.5, 9.5);
    camera.lookAt(x, 0, 0);
  }, [view, camera]);

  return null;
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function DesktopScene({
  onMonitorClick,
}) {
  const [view, setView] = useState("desktop");
  const [loading, setLoading] = useState(false);
  const [loadProgress, setLoadProgress] =
    useState(0);

  // Shows the site's boot loading screen, then swaps rooms.
  const runTransition = (nextView) => {
    if (loading) return;

    setLoading(true);
    setLoadProgress(0);

    const progressTimer = window.setInterval(() => {
      setLoadProgress((current) =>
        Math.min(current + 4, 100)
      );
    }, 55);

    window.setTimeout(() => {
      window.clearInterval(progressTimer);
      setView(nextView);
      setLoading(false);
    }, 1550);
  };

  const goToMuseum = () => {
    if (view === "museum") return;
    runTransition("museum");
  };

  const goToDesktop = () => {
    if (view === "desktop") return;
    runTransition("desktop");
  };

  return (
    <div style={{ width: "100%", height: "100%" }}>
    <Canvas
      shadows="percentage"
      camera={{
        position: [0, 1.5, 9.5],
        fov: 45,
      }}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      <pointLight
        position={[-4, 3, 2]}
        color="#b8c7ff"
        intensity={8}
        distance={10}
      />

      <pointLight
        position={[4, 2, -2]}
        color="#a9e8ff"
        intensity={6}
        distance={8}
      />

      {/* Desktop room (only when active) */}
      {view === "desktop" && (
        <>
          <Room />
          <Desk />
          <Monitor onClick={onMonitorClick} />
          <Keyboard />
          <Mouse />
          <GamingTower />
          <GamingChair />

          {/* Door to museum */}
          <Door onClick={goToMuseum} />
        </>
      )}

      {/* Museum room (only when active) */}
      {view === "museum" && (
        <>
          <MuseumRoom />

          {/* Return door */}
          <Door
            museum
            onClick={goToDesktop}
          />
        </>
      )}

      {/* Snap camera to the active room */}
      <CameraRig view={view} />

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        target={
          view === "museum"
            ? [26, 0, 0]
            : [0, 0, 0]
        }
        minAzimuthAngle={-Math.PI / 5}
        maxAzimuthAngle={Math.PI / 5}
        minPolarAngle={Math.PI / 2.05}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>

    {/* Room navigation button (matches the ENTER PC control style) */}
    <div
      style={{
        position: "fixed",
        bottom: "clamp(1rem, 3vw, 2rem)",
        left: "clamp(1rem, 3vw, 2rem)",
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.5rem",
        fontFamily: '"Courier New", monospace',
      }}
    >
      <button
        type="button"
        title={
          view === "museum"
            ? "Return to the office"
            : "Enter the tech museum"
        }
        aria-label={
          view === "museum"
            ? "Return to the office"
            : "Enter the tech museum"
        }
        onClick={
          view === "museum" ? goToDesktop : goToMuseum
        }
        disabled={loading}
        style={{
          border:
            view === "museum"
              ? "1px solid #38bdf8"
              : "1px solid #a855f7",
          borderRadius: "6px",
          padding: "0.7rem 1rem",
          background: "rgba(7, 16, 24, 0.9)",
          color:
            view === "museum" ? "#a5f3fc" : "#e9d5ff",
          boxShadow:
            view === "museum"
              ? "0 0 18px rgba(34, 211, 238, 0.25)"
              : "0 0 18px rgba(168, 85, 247, 0.25)",
          cursor: loading ? "wait" : "pointer",
          opacity: loading ? 0.6 : 1,
          font: "inherit",
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}
      >
        {view === "museum" ? "ENTER OFFICE" : "ENTER MUSEUM"}
      </button>

      <span
        style={{
          padding: "0.3rem 0.5rem",
          borderRadius: "4px",
          background: "rgba(7, 16, 24, 0.72)",
          color: "#d1d5db",
          fontSize: "0.7rem",
          textAlign: "left",
        }}
      >
        {view === "museum"
          ? "Or click the office door"
          : "Or click the door to explore"}
      </span>
    </div>

    {loading && (
      <LoadingScreen progress={loadProgress} />
    )}
    </div>
  );
}