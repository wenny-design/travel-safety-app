import { useEffect, useRef } from 'react'

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    let isDragging = false
    let startX = 0
    let scrollLeft = 0

    const onMouseDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (target.closest('button, a, input, textarea, select')) return

      isDragging = true
      startX = event.pageX
      scrollLeft = element.scrollLeft
      element.style.cursor = 'grabbing'
    }

    const snapToNearestChild = () => {
      const children = Array.from(element.children) as HTMLElement[]
      if (children.length === 0) return

      const containerCenter = element.scrollLeft + element.clientWidth / 2
      let closestChild = children[0]
      let closestDistance = Infinity

      for (const child of children) {
        const childCenter = child.offsetLeft + child.offsetWidth / 2
        const distance = Math.abs(childCenter - containerCenter)
        if (distance < closestDistance) {
          closestDistance = distance
          closestChild = child
        }
      }

      const target =
        closestChild.offsetLeft + closestChild.offsetWidth / 2 - element.clientWidth / 2
      element.scrollTo({ left: target, behavior: 'smooth' })
    }

    const stopDragging = () => {
      if (!isDragging) return

      isDragging = false
      element.style.cursor = 'grab'
      snapToNearestChild()
    }

    const onMouseMove = (event: MouseEvent) => {
      if (!isDragging) return

      event.preventDefault()
      const deltaX = event.pageX - startX
      element.scrollLeft = scrollLeft - deltaX
    }

    element.style.cursor = 'grab'
    element.addEventListener('mousedown', onMouseDown)
    element.addEventListener('mouseleave', stopDragging)
    element.addEventListener('mouseup', stopDragging)
    element.addEventListener('mousemove', onMouseMove)

    return () => {
      element.removeEventListener('mousedown', onMouseDown)
      element.removeEventListener('mouseleave', stopDragging)
      element.removeEventListener('mouseup', stopDragging)
      element.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return ref
}
