import './style.css'
import * as THREE from 'three'
import { GUI } from 'dat.gui'

// Create scene
const scene = new THREE.Scene()

// Create camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.z = 5

// Create renderer
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

// Create a cube
const geometry = new THREE.IcosahedronGeometry()
const material = new THREE.MeshStandardMaterial()
// 这里直接在material上设置onBeforeCompile，而不是通过customMaterial传入
material.onBeforeCompile = (shader: any) => {
  material.userData.shader = shader
  shader.uniforms.uTime = { value: 0 }
  shader.fragmentShader = shader.fragmentShader.replace(
    /* glsl */ `#include <color_pars_fragment>`,
    /* glsl */ `
    #include <color_pars_fragment>
      uniform float uTime;
    `
  )
  shader.fragmentShader = shader.fragmentShader.replace(
    /* glsl */ `#include <color_fragment>`,
    /* glsl */ `
    #include <color_fragment>
      diffuseColor = vec4(sin(uTime) * 0.5 + 0.5, 0, 1, 1);
    `
  )
}
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

// add a light
const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(1, 1, 1)
scene.add(light)

// GUI
const gui = new GUI()
const geoFolder = gui.addFolder('Cube')
geoFolder.add(cube.rotation, 'x', 0, Math.PI * 2)
geoFolder.add(cube.rotation, 'y', 0, Math.PI * 2)
geoFolder.add(cube.rotation, 'z', 0, Math.PI * 2)
geoFolder.open()

// Animation loop
let i = 0;
function animate() {
  requestAnimationFrame(animate)

  cube.rotation.x += 0.01
  cube.rotation.y += 0.01

  // 添加你的自定义动画
  i += 0.05;
  // 更新着色器时间
  if (material.userData.shader) {
    material.userData.shader.uniforms.uTime.value = i;
  }

  renderer.render(scene, camera)
}

animate()

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
