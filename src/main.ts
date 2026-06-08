import { invoke } from '@tauri-apps/api/core'
import { enableModernWindowStyle } from '@cloudworxx/tauri-plugin-mac-rounded-corners'

const CHCEK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><!-- Icon from Material Symbols by Google - https://github.com/google/material-design-icons/blob/master/LICENSE --><path fill="currentColor" d="m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z"/></svg>'
const ERR_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><!-- Icon from Bitcoin Icons by Bitcoin Design Community - https://github.com/BitcoinDesign/Bitcoin-Icons/blob/main/LICENSE-MIT --><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M5.47 5.47a.75.75 0 0 1 1.06 0l12 12a.75.75 0 1 1-1.06 1.06l-12-12a.75.75 0 0 1 0-1.06"/><path d="M18.53 5.47a.75.75 0 0 1 0 1.06l-12 12a.75.75 0 0 1-1.06-1.06l12-12a.75.75 0 0 1 1.06 0"/></g></svg>'
const LOADING_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><!-- Icon from Material Line Icons by Vjacheslav Trushkin - https://github.com/cyberalien/line-md/blob/master/license.txt --><path fill="none" stroke="currentColor" stroke-dasharray="16" stroke-dashoffset="16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3c4.97 0 9 4.03 9 9"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.2s" values="16;0"/><animateTransform attributeName="transform" dur="1.5s" repeatCount="indefinite" type="rotate" values="0 12 12;360 12 12"/></path></svg>'

const drawBubble = (status: 'SUCCESS' | 'ERROR' | 'LOADING' | 'HIDE') => {
  let bubble = document.querySelector('.bubble')

  if (!bubble) {
    console.error('bubble element not available')
    return
  }

  let display = 'flex'
  let svgImg = ''
  let backgroundColor = ''

  switch (status) {
    case 'SUCCESS': {
      svgImg = CHCEK_SVG
      backgroundColor = 'green'
      break
    }
    case 'ERROR': {
      svgImg = ERR_SVG
      backgroundColor = 'red'
      break
    }
    case 'LOADING': {
      svgImg = LOADING_SVG
      backgroundColor = 'transparent'
      break
    }
    case 'HIDE': {
      display = 'none'
      break
    }
    default:
      break
  }

  ;(bubble as HTMLElement).innerHTML = svgImg
  ;(bubble as HTMLElement).style.display = display
  ;(bubble as HTMLElement).style.backgroundColor = backgroundColor
}

const sendCommand = async (input: HTMLInputElement) => {
  drawBubble('LOADING')

  if (input.value === '') {
    drawBubble('ERROR')
    return
  }

  const response = await invoke('trigger_interaction', {
    prompt: input.value,
  })

  if (response === 200) {
    drawBubble('SUCCESS')
    input.value = ''
  } else {
    drawBubble('ERROR')
  }

  setTimeout(() => {
    drawBubble('HIDE')
  }, 1000)
  // check bubble
}

window.addEventListener('DOMContentLoaded', () => {
  enableModernWindowStyle({ cornerRadius: 0, offsetX: -100, offsetY: -100 })

  const input = document.querySelector('input')

  if (!input) return

  input.focus()
  input.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      sendCommand(input)
    }
  })

  const submitBtn = document.querySelector('button')

  if (submitBtn) {
    submitBtn.onclick = async () => {
      sendCommand(input)
    }
  }
})
