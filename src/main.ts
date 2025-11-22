import './style.css'
import { createRenderer } from './core/renderer'
import { createCamera } from './core/camera'
import { Loop } from './core/loop'
import { bindResize } from './core/resize'
import { createScene } from './scene/scene'
import { createLights } from './scene/lights'
import { loadTextures } from './assets/loaders'
import { createCube } from './objects/cube'
import { createGUI } from './ui/gui'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

async function bootstrap() {
  const scene = createScene()
  const camera = createCamera()
  const renderer = createRenderer()

  const controls = new OrbitControls(camera, renderer.domElement)

  const textures = await loadTextures()
  const cube = createCube(textures)
  scene.add(
    // cube.mesh,
    cube.mesh1,
    cube.plane
  )

  const { directional, ambient } = createLights()
  scene.add(directional, ambient)

  const gui = createGUI(cube.mesh, cube.material, textures)

  const loop = new Loop()
  loop.onTick(cube.update)
  loop.start(renderer, scene, camera)

  const disposeResize = bindResize(camera, renderer)

  return () => {
    disposeResize()
    gui.destroy()
    cube.dispose()
  }
}

bootstrap().catch((error) => {
  console.error('Failed to bootstrap scene', error)
})
