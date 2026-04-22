import html2canvas from 'html2canvas'

async function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Unable to create image blob'))
        return
      }

      resolve(blob)
    }, 'image/png')
  })
}

export async function exportScreenshot(
  element: HTMLElement,
  filename = 'codecanvas-screenshot'
): Promise<void> {
  const canvas = await html2canvas(element, {
    backgroundColor: '#0a0a0f',
    scale: 3,           // 3× for high DPI — sharp on retina
    useCORS: true,
    logging: false,
  })

  const link = document.createElement('a')
  link.download = `${filename}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export async function copyToClipboard(element: HTMLElement): Promise<void> {
  const canvas = await html2canvas(element, {
    backgroundColor: '#0a0a0f',
    scale: 3,
    useCORS: true,
    logging: false,
  })

  if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
    throw new Error('Clipboard image copy is not supported in this browser')
  }

  const blob = await canvasToBlob(canvas)

  await navigator.clipboard.write([
    new ClipboardItem({ 'image/png': blob }),
  ])
}
