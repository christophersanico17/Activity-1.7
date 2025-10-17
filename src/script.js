import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const canvas = document.querySelector('.webgl')

const scene = new THREE.Scene()

// torus removed per user request

const triangleGeometry = new THREE.BufferGeometry()
const count = 50 // 50 triangles
const positionsArray = new Float32Array(count * 3 * 3)
for (let i = 0; i < positionsArray.length; i++) {
    positionsArray[i] = (Math.random() - 0.5) * 5
}
const positionsAttribute = new THREE.BufferAttribute(positionsArray, 3)
triangleGeometry.setAttribute('position', positionsAttribute)


const triangleMaterial = new THREE.MeshBasicMaterial({ color: 0x06d6a0, wireframe: true })
const triangleMesh = new THREE.Mesh(triangleGeometry, triangleMaterial)
triangleMesh.position.y = -1.5
triangleMesh.position.x = -1.5
scene.add(triangleMesh)

// Star shape (extruded)
function createStarShape(radiusOuter = 0.7, radiusInner = 0.35, points = 5) {
    const shape = new THREE.Shape()
    for (let i = 0; i < points * 2; i++) {
        const angle = (i / (points * 2)) * Math.PI * 2
        const r = i % 2 === 0 ? radiusOuter : radiusInner
        const x = Math.cos(angle) * r
        const y = Math.sin(angle) * r
        if (i === 0) shape.moveTo(x, y)
        else shape.lineTo(x, y)
    }
    shape.closePath()
    return shape
}

const starShape = createStarShape(0.7, 0.35, 5)
const starGeometry = new THREE.ShapeGeometry(starShape)
const starMaterial = new THREE.MeshBasicMaterial({ color: 0xff006e, wireframe: true, side: THREE.DoubleSide })
const star = new THREE.Mesh(starGeometry, starMaterial)
star.position.x = 3.5
scene.add(star)

const boxGeometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2)
const boxMaterial = new THREE.MeshBasicMaterial({ color: 0xf94144, wireframe: true })
const box = new THREE.Mesh(boxGeometry, boxMaterial)
box.position.x = -4
scene.add(box)

const rectangleGeometry = new THREE.BoxGeometry(1.6, 0.9, 0.6)
const rectangleMaterial = new THREE.MeshBasicMaterial({ color: 0x3a86ff, wireframe: true })
const rectangle = new THREE.Mesh(rectangleGeometry, rectangleMaterial)
rectangle.position.x = 0.5
scene.add(rectangle)

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 6
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

window.addEventListener('resize', () =>
{
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

window.addEventListener('dblclick', () =>
{
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement

    if (!fullscreenElement)
    {
        if (canvas.requestFullscreen) canvas.requestFullscreen()
        else if (canvas.webkitRequestFullscreen) canvas.webkitRequestFullscreen()
    }
    else
    {
        if (document.exitFullscreen) document.exitFullscreen()
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen()
    }
})

const tick = () =>
{
    // Rotate all geometries
    box.rotation.y += 0.01
    rectangle.rotation.y += 0.01
    star.rotation.y += 0.01
    triangleMesh.rotation.y += 0.002

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()