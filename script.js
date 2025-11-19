// Import TubesCursor from CDN
import TubesCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js"

// Initialize Tubes Cursor
const app = TubesCursor(document.getElementById('canvas'), {
  tubes: {
    colors: ["#f967fb", "#53bc28", "#6958d5"],
    lights: {
      intensity: 200,
      colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"]
    }
  }
})

// Random colors generator
function randomColors(count) {
  return new Array(count)
    .fill(0)
    .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'))
}

// Change colors on click (excluding buttons and form elements)
document.body.addEventListener('click', (event) => {
  // Don't change colors if clicking on buttons, inputs, or the keypad
  if (
    event.target.closest('button') || 
    event.target.closest('input') || 
    event.target.closest('.keypad') ||
    event.target.closest('form')
  ) {
    return;
  }
  
  const colors = randomColors(3)
  const lightsColors = randomColors(4)
  console.log('New colors:', colors, lightsColors)
  app.tubes.setColors(colors)
  app.tubes.setLightsColors(lightsColors)
})

// Keypad Configuration
const keys = {
  one: {
    text: 'ok',
    key: 'o',
    travel: 26,
    hue: 114,
    saturation: 1.4,
    brightness: 1.2,
    element: document.querySelector('#one'),
  },
  two: {
    text: 'go',
    key: 'g',
    travel: 26,
    hue: 0,
    saturation: 0,
    brightness: 1.4,
    element: document.querySelector('#two'),
  },
  three: {
    text: 'create.',
    key: 'Enter',
    travel: 18,
    hue: 0,
    saturation: 0,
    brightness: 0.4,
    element: document.querySelector('#three'),
  },
}

// Audio setup
const clickAudio = new Audio(
  'https://cdn.freesound.org/previews/378/378085_6260145-lq.mp3'
)

// Apply button styles
Object.values(keys).forEach(key => {
  key.element.style.setProperty('--travel', key.travel)
  key.element.style.setProperty('--saturate', key.saturation)
  key.element.style.setProperty('--hue', key.hue)
  key.element.style.setProperty('--brightness', key.brightness)
  
  // Add click audio to buttons
  key.element.addEventListener('pointerdown', () => {
    clickAudio.currentTime = 0
    clickAudio.play()
  })
})

// Handle keyboard bindings
window.addEventListener('keydown', (event) => {
  Object.values(keys).forEach(key => {
    if (event.key === key.key) {
      key.element.dataset.pressed = true
      clickAudio.currentTime = 0
      clickAudio.play()
    }
  })
})

window.addEventListener('keyup', (event) => {
  Object.values(keys).forEach(key => {
    if (event.key === key.key) {
      key.element.dataset.pressed = false
    }
  })
})

// Prevent form submission
document.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault()
  alert('感謝訂閱！這是展示版本，表單不會實際提交。')
})

