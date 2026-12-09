const ROTATION = {
  r: undefined,
  l: 'rotate(180 6 6)',
  u: 'rotate(-90 6 6)',
  d: 'rotate(90 6 6)',
}

export default function PixelArrow({ direction = 'r', className = '', color = 'currentColor' }) {
  const transform = ROTATION[direction]

  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true" fill={color} shapeRendering="crispEdges">
      <path d="M1 5h6V3h1v1h1v1h1v2H9v1H8v1H7V7H1V5z" transform={transform} />
    </svg>
  )
}
