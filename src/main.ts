import './style.css'
import * as THREE from 'three'
import { GUI } from 'lil-gui'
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

//initialize loader
const loadingManager = new THREE.LoadingManager()
loadingManager.onProgress
const textLoader = new THREE.TextureLoader(loadingManager);

// Create a cube
const geometry = new THREE.BoxGeometry(1, 1, 1, 50, 10, 10)

const diffTexture = textLoader.load(sources.diff) // 加载纹理图片
diffTexture.colorSpace = THREE.SRGBColorSpace // 对显色影响极大
const aoTexture = textLoader.load(sources.ao) // 加载纹理图片
const dispTexture = textLoader.load(sources.disp) // 加载纹理图片
dispTexture.colorSpace = THREE.NoColorSpace
const normTexture = textLoader.load(sources.norm) // 加载纹理图片
const material = new THREE.MeshStandardMaterial()

material.map = diffTexture
material.aoMap = aoTexture
material.displacementMap = dispTexture
material.displacementScale = 0
material.normalMap = normTexture

const cube = new THREE.Mesh(geometry, material) // 创建网格模型

loadingManager.onLoad = () => {
  console.log('texture loaded');
  scene.add(cube)
};
loadingManager.onError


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
// geometry
const geoFolder = gui.addFolder('Geometry')
geoFolder.add(cube.rotation, 'x', 0, Math.PI * 2)
geoFolder.add(cube.rotation, 'y', 0, Math.PI * 2)
geoFolder.add(cube.rotation, 'z', 0, Math.PI * 2)
geoFolder.open()
// texture
const controls = {
  useDiff: true,
  useAO: true,
  useNorm: true
}
const txtFolder = gui.addFolder('Texture')
txtFolder.add(material, 'displacementScale', 0, 1).name('Displaycement Scale')
txtFolder.add(controls, 'useDiff').name('Diff')
  .onChange((v: boolean) => {
    material.map = v ? diffTexture : null;
    material.needsUpdate = true;
  })
txtFolder.add(controls, 'useAO').name('AO')
  .onChange((v: boolean) => {
    material.aoMap = v ? aoTexture : null;
    material.needsUpdate = true;
  })
txtFolder.add(controls, 'useNorm').name('Normal')
  .onChange((v: boolean) => {
    material.normalMap = v ? normTexture : null;
    material.needsUpdate = true;
  })
txtFolder.open()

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
