import type { CSSProperties } from 'react'
import { slant, type Piece } from './furniture'

interface FurniturePieceProps {
  piece: Piece
  /** Index of the order it belongs to. */
  order: number
  /** Which of the order's parts it is, counting across. */
  slot: number
}

/** One part of a finished product. planner-figure.css moves it. */
export function FurniturePiece({ piece, order, slot }: FurniturePieceProps) {
  const { part, x, y, width, height, depth, apart, among } = piece
  const across = depth * slant.x
  const up = depth * slant.y
  const size = { width: width + across, height: height + up }

  return (
    <svg
      className="planner-piece"
      data-part={part}
      aria-hidden="true"
      viewBox={`0 0 ${size.width} ${size.height}`}
      style={
        {
          '--order': order,
          '--slot': slot,
          '--w': size.width,
          '--ht': size.height,
          '--x': x + size.width / 2,
          '--y': y - up + size.height / 2,
          '--apart-x': apart[0],
          '--apart-y': apart[1],
          '--among-x': among[0],
          '--among-y': among[1],
        } as CSSProperties
      }
    >
      <path data-face="top" d={`M0 ${up} L${across} 0 H${size.width} L${width} ${up} Z`} />
      <path
        data-face="side"
        d={`M${width} ${up} L${size.width} 0 V${height} L${width} ${size.height} Z`}
      />
      <path data-face="front" d={`M0 ${up} H${width} V${size.height} H0 Z`} />
      {part === 'Drawer' && <path d={`M${width / 2 - 5} ${up + height / 2} h10`} />}
    </svg>
  )
}
