import { createFileRoute } from '@tanstack/react-router'
import { useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: App,
})

type VirtualListProps<T> = {
  items: Array<T>
  viewportHeight: number
  itemHeight: number
  overscan?: number
  render: (item: T) => React.ReactNode
}

const VirtualList = <T,>({
  items,
  viewportHeight,
  itemHeight,
  overscan = 1,
  render,
}: VirtualListProps<T>) => {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const totalHeight = items.length * itemHeight

  const visibleCount = Math.ceil(viewportHeight / itemHeight)

  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
  const end = Math.min(items.length - 1, start + visibleCount + overscan * 2)

  const offsetY = start * itemHeight
  const visibleItems = items.slice(start, end + 1)

  return (
    <div>
      <div className="sticky">
        <div>Total Height: {totalHeight}</div>
        <div>Scroll Top: {scrollTop}</div>
        <div>Offset Y: {offsetY}</div>
      </div>
      <div
        id="viewport"
        ref={viewportRef}
        style={{ height: viewportHeight, overflow: 'auto' }}
        className="border border-red-500"
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      >
        <div id="spacer" style={{ height: totalHeight, position: 'relative' }}>
          <div
            id="slice"
            style={{ position: 'absolute', top: offsetY, left: 0, right: 0 }}
          >
            {visibleItems.map((item, index) => (
              <div
                key={start + index}
                id={`fixed-height-${item}`}
                style={{ height: itemHeight }}
                className="bg-indigo-300 border border-red-500"
              >
                {render(item)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const items = Array.from({ length: 1000 }, (_, i) => i)
  return (
    <VirtualList
      items={items}
      viewportHeight={48 * 5}
      itemHeight={48}
      render={(item) => <div>Item {item + 1}</div>}
    />
  )
}
