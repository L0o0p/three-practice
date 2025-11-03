import './style.css'
import * as THREE from 'three'
import { GUI } from 'dat.gui'
import { sources } from './sources'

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
const geometry = new THREE.BoxGeometry(1, 1, 1, 50, 10, 10)
const diffTexture = new THREE.TextureLoader().load(sources.diff) // 加载纹理图片
diffTexture.colorSpace = THREE.SRGBColorSpace // 对显色影响极大
const aoTexture = new THREE.TextureLoader().load(sources.ao) // 加载纹理图片
const dispTexture = new THREE.TextureLoader().load(sources.disp) // 加载纹理图片

// const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }) // 不受光照影响Material()// 不受光照影响
// const material = new THREE.MeshStandardMaterial()
const material = new THREE.MeshStandardMaterial({
  displacementScale: .4
})
material.map = diffTexture
material.aoMap = aoTexture
material.displacementMap = dispTexture

const cube = new THREE.Mesh(geometry, material)

scene.add(cube)

// add a light
const light = new THREE.DirectionalLight(0xffffff, 2)
const ambientLight = new THREE.AmbientLight(0xffffff, 1)
light.position.set(1, 1, 1)
scene.add(
  light,
  ambientLight
)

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

  renderer.render(scene, camera)
}

animate()

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
