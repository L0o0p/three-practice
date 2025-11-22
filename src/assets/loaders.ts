import * as THREE from 'three'
import { sources } from '../sources'

export type TextureSet = {
  diff: THREE.Texture
  ao: THREE.Texture
  disp: THREE.Texture
  norm: THREE.Texture
}

export async function loadTextures(): Promise<TextureSet> {
  const manager = new THREE.LoadingManager()
  const loader = new THREE.TextureLoader(manager)

  const textures: TextureSet = {
    diff: loader.load(sources.diff),
    ao: loader.load(sources.ao),
    disp: loader.load(sources.disp),
    norm: loader.load(sources.norm)
  }

  textures.diff.colorSpace = THREE.SRGBColorSpace
  textures.disp.colorSpace = THREE.NoColorSpace

  return new Promise((resolve, reject) => {
    manager.onLoad = () => resolve(textures)
    manager.onError = (url) => reject(new Error(`Texture failed to load: ${url ?? 'unknown'}`))
    manager.onProgress = (url, loaded, total) => {
      console.log(`Loading ${url} (${loaded}/${total})`)
    }
  })
}
