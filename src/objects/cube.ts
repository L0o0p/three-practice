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
  const material2 = new THREE.MeshStandardMaterial()

  const mesh = new THREE.Mesh(geometry, material)
  const mesh1 = new THREE.Mesh(geometry, material2)

  const rotationSpeed = 0.6

  const geometry1 = new THREE.PlaneGeometry(5, 5);
  const material1 = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const plane = new THREE.Mesh(geometry1, material1);
  plane.rotation.x = Math.PI / 2
  mesh1.position.y = .5

  //shadow on
  mesh1.receiveShadow = true
  mesh1.castShadow = true
  plane.receiveShadow = true
  // plane.castShadow = true
  const update = (dt: number) => {
    mesh.rotation.x += rotationSpeed * dt
    mesh.rotation.y += rotationSpeed * dt
  }

  const dispose = () => {
    geometry.dispose()
    material.dispose()
  }

  return {
    plane,
    mesh,
    mesh1,
    material,
    update,
    dispose
  }
}
