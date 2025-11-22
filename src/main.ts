import './style.css'
import { createRenderer } from './core/renderer'
import { createCamera } from './core/camera'
import { Loop } from './core/loop'
import { bindResize } from './core/resize'
import { createScene } from './scene/scene'
import { createLights } from './scene/lights'
import { loadTextures } from './assets/loaders'
import { createCube } from './objects/cube'
import { createGUI, createLightsGUI, type LightsSet } from './ui/gui'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

async function bootstrap() {
  const scene = createScene()
  const camera = createCamera(5)
  const renderer = createRenderer()

  // 相机控制器
  const controls = new OrbitControls(camera, renderer.domElement)

  const textures = await loadTextures()
  const cube = createCube(textures)
  scene.add(
    // cube.mesh,
    cube.mesh1,
    cube.plane
  )

  // 创建所有灯光对象
  const lights = createLights()
  const { directional, ambient, hemisphereLight, pointLight, rectAreaLight, spotLight } = lights

  // 将灯光添加到场景中（根据需要启用或禁用）
  scene.add(
    directional,    // 直射灯（暂时注释）
    ambient,        // 环境灯（暂时注释）
    hemisphereLight, // 半球光（暂时注释）
    pointLight,     // 点光（暂时注释）
    rectAreaLight,    // 矩形光（当前启用）
    spotLight         // 聚光灯（当前启用）
  )

  // 创建物体控制GUI
  const gui = createGUI(cube.mesh, cube.material, textures)

  // 创建灯光控制GUI
  const lightsGUI = createLightsGUI(lights as LightsSet, scene)

  const loop = new Loop()
  loop.onTick(cube.update)
  loop.start(renderer, scene, camera)

  const disposeResize = bindResize(camera, renderer)

  return () => {
    disposeResize()
    gui.destroy()
    lightsGUI.destroy() // 销毁灯光GUI
    cube.dispose()
  }
}

bootstrap().catch((error) => {
  console.error('Failed to bootstrap scene', error)
})
