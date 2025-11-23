import * as THREE from 'three'
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js'

export function createLights() {
  // 直射灯 
  const directional = new THREE.DirectionalLight(0xffffff, 2)
  // 环境灯 - no shadows
  const ambient = new THREE.AmbientLight(0xffffff, 1)
  // 半球光 
  const hemisphereLight = new THREE.HemisphereLight(0x00ffff, 0xffff00, 1)
  // 点光
  // Point light
  const pointLight = new THREE.PointLight(0xff9000, 5, 1.5, 1)
  // 场光
  const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 6, 1, 1)
  // spotLight
  const spotLight = new THREE.SpotLight()

  directional.position.set(1, 1, 1)
  pointLight.position.set(1, 1, 1)

  const a = 1024
  // shadow on
  directional.castShadow = true
  directional.shadow.mapSize.height = a
  directional.shadow.mapSize.width = a
  directional.shadow.camera.far = 5
  const shadowCamerahelper = new THREE.CameraHelper(directional.shadow.camera);

  // 空对象
  const directionalLightHelper = new THREE.DirectionalLightHelper(directional, 0.2)
  const hemisphereLightHelper = new THREE.HemisphereLightHelper(hemisphereLight, 0.2)
  const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2)
  const rectAreaLightHelper = new RectAreaLightHelper(rectAreaLight)
  const spotLightHelper = new THREE.SpotLightHelper(spotLight)

  return {
    directional,
    ambient,
    hemisphereLight,
    pointLight,
    rectAreaLight,
    spotLight,
    directionalLightHelper,
    hemisphereLightHelper,
    pointLightHelper,
    rectAreaLightHelper,
    spotLightHelper
    , shadowCamerahelper
  }
}