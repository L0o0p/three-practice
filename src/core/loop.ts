import * as THREE from 'three'

type UpdateFn = (dt: number) => void

export class Loop {
  private readonly updaters = new Set<UpdateFn>()
  private readonly clock = new THREE.Clock()
  private renderer?: THREE.WebGLRenderer
  private scene?: THREE.Scene
  private camera?: THREE.PerspectiveCamera

  onTick(fn: UpdateFn) {
    this.updaters.add(fn)
    return () => this.updaters.delete(fn)
  }

  start(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.renderer = renderer
    this.scene = scene
    this.camera = camera
    this.clock.start()
    this.animate()
  }

  private animate = () => {
    requestAnimationFrame(this.animate)
    const delta = this.clock.getDelta()
    this.updaters.forEach((fn) => fn(delta))
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera)
    }
  }
}
