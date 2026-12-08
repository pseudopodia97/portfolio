/**
 * The chomper: Sarthak's own character, taken from the context meter in his Claude Code status line.
 * Two half-discs that open and close. Body colour comes from `currentColor`, the eye from `--eye`.
 */

type ShapeProps = { eye?: boolean };

/** The bare shape, centred on 0,0 with a radius of 50. Use inside an existing <svg>. */
export const ChomperShape = ({ eye = true }: ShapeProps) => (
  <>
    <g className="jaw jaw-top">
      <circle r="50" fill="none" />
      <path d="M-50 0A50 50 0 0 1 50 0Z" fill="currentColor" />
      {eye && <circle className="chomper-eye" cx="4" cy="-27" r="6.5" />}
    </g>
    <g className="jaw jaw-bottom">
      <circle r="50" fill="none" />
      <path d="M-50 0A50 50 0 0 0 50 0Z" fill="currentColor" />
    </g>
  </>
);

type Props = ShapeProps & { className?: string; chomping?: boolean };

const Chomper = ({ className = "", chomping = false, eye = true }: Props) => (
  <svg viewBox="-50 -50 100 100" className={`chomper ${className}`} data-chomping={chomping} aria-hidden="true" focusable="false">
    <ChomperShape eye={eye} />
  </svg>
);

export default Chomper;
