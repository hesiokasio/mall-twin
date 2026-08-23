import * as THREE from 'three'
import React, { useEffect, useRef } from 'react'
import { useGraph, ThreeElements } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { GLTF, SkeletonUtils } from 'three-stdlib'

type ActionName = 'mixamo.com' | 'Take 001'

interface GLTFAction extends THREE.AnimationClip {
  name: ActionName
}

type GLTFResult = GLTF & {
  nodes: {
    Ch02_Sneakers: THREE.SkinnedMesh
    Ch02_Socks: THREE.SkinnedMesh
    Ch02_Hair: THREE.SkinnedMesh
    Ch02_Cloth: THREE.SkinnedMesh
    Ch02_Eyelashes: THREE.SkinnedMesh
    Ch02_Body: THREE.SkinnedMesh
    mixamorigHips: THREE.Bone
  }
  materials: {
    Ch02_body: THREE.MeshStandardMaterial
    Ch02_hair: THREE.MeshStandardMaterial
  }
  animations: GLTFAction[]
}

export default function Character(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { scene, animations } = useGLTF('/character.glb')
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene])
  
  const { nodes, materials } = useGraph(clone) as unknown as GLTFResult
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    const action = actions['mixamo.com'] || actions['Take 001'];
    if (action) {
      action.play();
    }
  }, [actions]);

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Scene">
        <group position={[0.015, 0, 0]}>
          <primitive object={nodes.mixamorigHips} />
          <skinnedMesh name="Ch02_Sneakers" geometry={nodes.Ch02_Sneakers.geometry} material={materials.Ch02_body} skeleton={nodes.Ch02_Sneakers.skeleton} />
          <skinnedMesh name="Ch02_Socks" geometry={nodes.Ch02_Socks.geometry} material={materials.Ch02_body} skeleton={nodes.Ch02_Socks.skeleton} />
          <skinnedMesh name="Ch02_Hair" geometry={nodes.Ch02_Hair.geometry} material={materials.Ch02_hair} skeleton={nodes.Ch02_Hair.skeleton} />
          <skinnedMesh name="Ch02_Cloth" geometry={nodes.Ch02_Cloth.geometry} material={materials.Ch02_body} skeleton={nodes.Ch02_Cloth.skeleton} />
          <skinnedMesh name="Ch02_Eyelashes" geometry={nodes.Ch02_Eyelashes.geometry} material={materials.Ch02_hair} skeleton={nodes.Ch02_Eyelashes.skeleton} />
          <skinnedMesh name="Ch02_Body" geometry={nodes.Ch02_Body.geometry} material={materials.Ch02_body} skeleton={nodes.Ch02_Body.skeleton} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/character.glb')