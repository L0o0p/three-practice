import { GUI } from 'lil-gui'
import * as THREE from 'three'
import type { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js'
import type { TextureSet } from '../assets/loaders'

/**
 * 创建网格物体的GUI控制面板
 * @param mesh - 三维网格对象，用于控制几何体变换
 * @param material - 标准材质对象，用于控制材质属性和纹理
 * @param textures - 纹理集合，包含漫反射、AO、法线等纹理
 * @returns GUI实例，可用于销毁和管理
 */
export function createGUI(mesh: THREE.Mesh, material: THREE.MeshStandardMaterial, textures: TextureSet) {
  // 创建主GUI实例
  const gui = new GUI()

  // === 几何体控制面板 ===
  const geoFolder = gui.addFolder('Geometry')
  // 添加X轴旋转控制，范围0到2π（360度）
  geoFolder.add(mesh.rotation, 'x', 0, Math.PI * 2).name('X轴旋转')
  // 添加Y轴旋转控制，范围0到2π（360度）
  geoFolder.add(mesh.rotation, 'y', 0, Math.PI * 2).name('Y轴旋转')
  // 添加Z轴旋转控制，范围0到2π（360度）
  geoFolder.add(mesh.rotation, 'z', 0, Math.PI * 2).name('Z轴旋转')
  // 默认展开几何体面板
  geoFolder.close()

  // === 纹理控制对象 ===
  const controls = {
    useDiff: true,    // 是否使用漫反射纹理
    useAO: true,      // 是否使用环境光遮蔽纹理
    useNorm: true     // 是否使用法线纹理
  }

  // === 纹理控制面板 ===
  const txtFolder = gui.addFolder('Texture')
  // 位移贴图缩放控制，影响表面凹凸程度
  txtFolder.add(material, 'displacementScale', 0, 1).name('位移缩放')

  // 漫反射纹理开关控制
  txtFolder
    .add(controls, 'useDiff')
    .name('漫反射纹理')
    .onChange((v: boolean) => {
      // 根据开关状态设置或清除漫反射纹理
      material.map = v ? textures.diff : null
      // 标记材质需要更新，使更改生效
      material.needsUpdate = true
    })

  // 环境光遮蔽纹理开关控制
  txtFolder
    .add(controls, 'useAO')
    .name('AO纹理')
    .onChange((v: boolean) => {
      // 根据开关状态设置或清除AO纹理
      material.aoMap = v ? textures.ao : null
      material.needsUpdate = true
    })

  // 法线纹理开关控制
  txtFolder
    .add(controls, 'useNorm')
    .name('法线纹理')
    .onChange((v: boolean) => {
      // 根据开关状态设置或清除法线纹理
      material.normalMap = v ? textures.norm : null
      material.needsUpdate = true
    })
  // 默认展开纹理面板
  txtFolder.close()

  return gui
}

/**
 * 灯光集合类型定义
 */
export interface LightsSet {
  directional: THREE.DirectionalLight
  directionalLightHelper: THREE.DirectionalLightHelper
  ambient: THREE.AmbientLight
  hemisphereLight: THREE.HemisphereLight
  hemisphereLightHelper: THREE.HemisphereLightHelper
  pointLight: THREE.PointLight
  pointLightHelper: THREE.PointLightHelper
  rectAreaLight: THREE.RectAreaLight
  rectAreaLightHelper: RectAreaLightHelper
  spotLight: THREE.SpotLight
  spotLightHelper: THREE.SpotLightHelper
}

/**
 * 创建灯光系统的GUI控制面板
 * @param lights - 灯光集合，包含所有类型的灯光对象
 * @param scene - 三维场景对象，用于添加/移除灯光
 * @returns GUI实例，可用于销毁和管理
 */
export function createLightsGUI(lights: LightsSet, scene: THREE.Scene): GUI {
  // 创建灯光专用的GUI实例
  const lightsGUI = new GUI()
  lightsGUI.title('灯光控制')

  // === 灯光开关控制 ===
  const lightToggles = {
    directional: true,
    ambient: false,
    hemisphereLight: false,
    pointLight: false,
    rectAreaLight: false,
    spotLight: false
  }

  const toggleFolder = lightsGUI.addFolder('灯光开关（on/off）')
  toggleFolder
    .add(lightToggles, 'directional')
    .name('直射灯')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(
          lights.directionalLightHelper,
          lights.directional
          , lights.shadowCamerahelper
        )
      } else {
        scene.remove(lights.directionalLightHelper, lights.directional, lights.shadowCamerahelper)
      }
    })

  // 默认启用直射灯及其辅助线
  if (lightToggles.directional) {
    scene.add(lights.directionalLightHelper, lights.directional, lights.shadowCamerahelper)
  }

  toggleFolder
    .add(lightToggles, 'ambient')
    .name('环境灯')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(lights.ambient)
      } else {
        scene.remove(lights.ambient)
      }
    })

  toggleFolder
    .add(lightToggles, 'hemisphereLight')
    .name('半球光')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(lights.hemisphereLightHelper, lights.hemisphereLight)
      } else {
        scene.remove(lights.hemisphereLightHelper, lights.hemisphereLight)
      }
    })

  toggleFolder
    .add(lightToggles, 'pointLight')
    .name('点光')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(lights.pointLightHelper, lights.pointLight)
      } else {
        scene.remove(lights.pointLightHelper, lights.pointLight)
      }
    })

  toggleFolder
    .add(lightToggles, 'rectAreaLight')
    .name('矩形光')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(lights.rectAreaLightHelper, lights.rectAreaLight)
      } else {
        scene.remove(lights.rectAreaLightHelper, lights.rectAreaLight)
      }
    })

  toggleFolder
    .add(lightToggles, 'spotLight')
    .name('聚光灯')
    .onChange((v: boolean) => {
      if (v) {
        scene.add(lights.spotLightHelper, lights.spotLight)
        lights.spotLightHelper.update()
      } else {
        scene.remove(lights.spotLightHelper, lights.spotLight)
      }
    })

  // === 直射灯控制面板 ===
  const directionalFolder = lightsGUI.addFolder('直射灯 (DirectionalLight)')
  directionalFolder.addColor(lights.directional, 'color').name('颜色')
  directionalFolder.add(lights.directional, 'intensity', 0, 10).name('强度')

  // 位置控制
  const directionalPosFolder = directionalFolder.addFolder('位置')
  directionalPosFolder.add(lights.directional.position, 'x', -10, 10).name('X')
  directionalPosFolder.add(lights.directional.position, 'y', -10, 10).name('Y')
  directionalPosFolder.add(lights.directional.position, 'z', -10, 10).name('Z')
  directionalPosFolder.close()

  // === 环境灯控制面板 ===
  const ambientFolder = lightsGUI.addFolder('环境灯 (AmbientLight)')
  ambientFolder.addColor(lights.ambient, 'color').name('颜色')
  ambientFolder.add(lights.ambient, 'intensity', 0, 5).name('强度')

  // === 半球光控制面板 ===
  const hemisphereFolder = lightsGUI.addFolder('半球光 (HemisphereLight)')
  hemisphereFolder.addColor(lights.hemisphereLight, 'color').name('天空颜色')
  hemisphereFolder.addColor(lights.hemisphereLight, 'groundColor').name('地面颜色')
  hemisphereFolder.add(lights.hemisphereLight, 'intensity', 0, 5).name('强度')

  // === 点光控制面板 ===
  const pointFolder = lightsGUI.addFolder('点光 (PointLight)')
  pointFolder.addColor(lights.pointLight, 'color').name('颜色')
  pointFolder.add(lights.pointLight, 'intensity', 0, 20).name('强度')
  pointFolder.add(lights.pointLight, 'distance', 0, 100).name('照射距离')
  pointFolder.add(lights.pointLight, 'decay', 0, 5).name('衰减系数')

  // 点光位置控制
  const pointPosFolder = pointFolder.addFolder('位置')
  pointPosFolder.add(lights.pointLight.position, 'x', -10, 10).name('X')
  pointPosFolder.add(lights.pointLight.position, 'y', -10, 10).name('Y')
  pointPosFolder.add(lights.pointLight.position, 'z', -10, 10).name('Z')
  pointPosFolder.close()

  // === 矩形光控制面板 ===
  const rectAreaFolder = lightsGUI.addFolder('矩形光 (RectAreaLight)')
  rectAreaFolder.addColor(lights.rectAreaLight, 'color').name('颜色')
  rectAreaFolder.add(lights.rectAreaLight, 'intensity', 0, 20).name('强度')
  rectAreaFolder.add(lights.rectAreaLight, 'width', 0.1, 10).name('宽度')
  rectAreaFolder.add(lights.rectAreaLight, 'height', 0.1, 10).name('高度')

  // === 聚光灯控制面板 ===
  const spotFolder = lightsGUI.addFolder('聚光灯 (SpotLight)')
  spotFolder.addColor(lights.spotLight, 'color').name('颜色')
  spotFolder.add(lights.spotLight, 'intensity', 0, 20).name('强度')
  spotFolder.add(lights.spotLight, 'distance', 0, 100).name('照射距离')
  spotFolder.add(lights.spotLight, 'angle', 0, Math.PI / 2).name('锥角')
  spotFolder.add(lights.spotLight, 'penumbra', 0, 1).name('半影')
  spotFolder.add(lights.spotLight, 'decay', 0, 5).name('衰减系数')

  // 聚光灯位置控制
  const spotPosFolder = spotFolder.addFolder('位置')
  spotPosFolder.add(lights.spotLight.position, 'x', -10, 10).name('X')
  spotPosFolder.add(lights.spotLight.position, 'y', -10, 10).name('Y')
  spotPosFolder.add(lights.spotLight.position, 'z', -10, 10).name('Z')
  spotPosFolder.close()

  // 聚光灯目标控制
  const spotTargetFolder = spotFolder.addFolder('目标')
  spotTargetFolder.add(lights.spotLight.target.position, 'x', -10, 10).name('X')
  spotTargetFolder.add(lights.spotLight.target.position, 'y', -10, 10).name('Y')
  spotTargetFolder.add(lights.spotLight.target.position, 'z', -10, 10).name('Z')
  spotTargetFolder.close()

  // 默认展开一些常用面板
  toggleFolder.open()
  directionalFolder.close()
  ambientFolder.close()
  hemisphereFolder.close()
  pointFolder.close()
  rectAreaFolder.close()
  spotFolder.close()

  return lightsGUI
}
