import { BrandEmblem } from "./brand-emblem";
export function Orbital() {
  return (
    <div className="orbital" aria-hidden="true">
      <div className="orbital-grid" />
      <span className="orbit-caption top">SYSTEM / NINETAN9</span>
      <span className="orbit-cross cross-one">+</span>
      <span className="orbit-cross cross-two">+</span>
      <div className="orbit-glow" />
      <div className="orbit-ring ring-one" />
      <div className="orbit-ring ring-two" />
      <div className="orbit-ring ring-three" />
      <div className="orbit-ring ring-four" />
      <div className="orbit-core">
        <BrandEmblem className="hero-emblem" priority />
        <span className="core-caption">PURPOSE → PRECISION</span>
      </div>
      <span className="orbit-node node-one" />
      <span className="orbit-node node-two" />
      <div className="orbit-tag tag-one">
        <span /> IDEAS INTO IMPACT
      </div>
      <div className="orbit-tag tag-two">
        BUILT TOGETHER <span>↗</span>
      </div>
      <span className="orbit-caption bottom">
        6 DIVISIONS. ONE SHARED DIRECTION.
      </span>
    </div>
  );
}
