// import React from 'react'
// import { Environment, OrbitControls ,Float} from '@react-three/drei'
// import { Model } from '../public/Scene' // agar Scene.jsx me named export banaya hai to yeh chalega
// import { useFrame } from '@react-three/fiber'
// const SceneEarth = () => {
  
//   return (
//     <>
//       <perspectiveCamera fov={45} near={0.1} far={10000} makeDefault position={[0, 0, 10]} />
//       <ambientLight intensity={1} />
//       <Environment preset="city" />
//       <OrbitControls  enableDamping  enableZoom = {false}/>
//      <Float speed={7}>
//        <Model />
//      </Float>
//     </>
//   )
// }

// export default SceneEarth

import React, { forwardRef, useRef } from "react";
import { Environment, OrbitControls, Float } from "@react-three/drei";
import { Model } from "../public/Scene";
import { useFrame } from "@react-three/fiber";

const SceneEarth = forwardRef(({ scrollProgress }, ref) => {
  // We create an internal ref to the model if ref is not provided (fallback)
  const localRef = useRef();

  // Decide which ref to use (forwarded or local)
  const modelRef = ref || localRef;

  useFrame(() => {
    if (modelRef.current) {
      // Rotate on Y axis based on scrollProgress (0 to 1)
      modelRef.current.rotation.y = scrollProgress ? scrollProgress.current * Math.PI * 2 : 0;

      // Optional: add slow idle rotation on X or Z for natural effect
      modelRef.current.rotation.x = 0.1 * Math.sin(Date.now() / 2000);
    }
  });

  return (
    <>
      <perspectiveCamera fov={45} near={0.1} far={10000} makeDefault position={[0, 0, 10]} />
      <ambientLight intensity={1} />
      <Environment preset="city" />
      <OrbitControls enableDamping enableZoom={false} />
      <Float speed={1}>
        {/* Attach ref here to the Model group/mesh */}
        <group ref={modelRef}>
          <Model />
        </group>
      </Float>
    </>
  );
});

export default SceneEarth;

