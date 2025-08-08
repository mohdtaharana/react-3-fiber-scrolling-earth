import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Model(props) { // named export banaya
  const { nodes, materials } = useGLTF('/scene.gltf')
  
  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.Object_4.geometry}
        material={materials['Scene_-_Root']}
        scale={2.4}
      />
    </group>
  )
}

useGLTF.preload('/scene.gltf')
