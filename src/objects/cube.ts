import * as THREE from 'three'
import type { TextureSet } from '../assets/loaders'

export function createCube(textures: TextureSet) {
  const geometry = new THREE.BoxGeometry(1, 1, 1, 50, 10, 10)
  geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(geometry.attributes.uv.array, 2))

  const material = new THREE.MeshStandardMaterial({
    map: textures.diff,
    aoMap: textures.ao,
    displacementMap: textures.disp,
    displacementScale: 0,
    normalMap: textures.norm
  })

  const mesh = new THREE.Mesh(geometry, material)
  const rotationSpeed = 0.6

  const update = (dt: number) => {
    mesh.rotation.x += rotationSpeed * dt
    mesh.rotation.y += rotationSpeed * dt
  }

  const dispose = () => {
    geometry.dispose()
    material.dispose()
  }

  return { mesh, material, update, dispose }
}
