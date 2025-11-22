import { GUI } from 'lil-gui'
import * as THREE from 'three'
import type { TextureSet } from '../assets/loaders'

export function createGUI(mesh: THREE.Mesh, material: THREE.MeshStandardMaterial, textures: TextureSet) {
  const gui = new GUI()

  const geoFolder = gui.addFolder('Geometry')
  geoFolder.add(mesh.rotation, 'x', 0, Math.PI * 2)
  geoFolder.add(mesh.rotation, 'y', 0, Math.PI * 2)
  geoFolder.add(mesh.rotation, 'z', 0, Math.PI * 2)
  geoFolder.open()

  const controls = {
    useDiff: true,
    useAO: true,
    useNorm: true
  }

  const txtFolder = gui.addFolder('Texture')
  txtFolder.add(material, 'displacementScale', 0, 1).name('Displaycement Scale')
  txtFolder
    .add(controls, 'useDiff')
    .name('Diff')
    .onChange((v: boolean) => {
      material.map = v ? textures.diff : null
      material.needsUpdate = true
    })
  txtFolder
    .add(controls, 'useAO')
    .name('AO')
    .onChange((v: boolean) => {
      material.aoMap = v ? textures.ao : null
      material.needsUpdate = true
    })
  txtFolder
    .add(controls, 'useNorm')
    .name('Normal')
    .onChange((v: boolean) => {
      material.normalMap = v ? textures.norm : null
      material.needsUpdate = true
    })
  txtFolder.open()

  return gui
}
