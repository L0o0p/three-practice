import * as THREE from 'three'

export function createLights() {
  const directional = new THREE.DirectionalLight(0xffffff, 2)
  directional.position.set(1, 1, 1)
  const ambient = new THREE.AmbientLight(0xffffff, 1)
  return { directional, ambient }
}
