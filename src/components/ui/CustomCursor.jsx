import { useCustomCursor } from '../../hooks/useCustomCursor'

export default function CustomCursor() {
  const { position, isHovered } = useCustomCursor()

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: position.x - 10,
          top: position.y - 10,
        }}
        data-hovered={isHovered}
      />
      <div
        className="cursor-glow"
        style={{
          left: position.x - 150,
          top: position.y - 150,
        }}
      />
    </>
  )
}
