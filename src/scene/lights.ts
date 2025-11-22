import * as THREE from 'three'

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
  return { directional, ambient, hemisphereLight, pointLight, rectAreaLight, spotLight }
}
