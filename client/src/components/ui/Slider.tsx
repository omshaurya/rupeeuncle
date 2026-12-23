import type { CSSProperties, InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

export default function Slider({ value, min, max, onChange, className = "", ...rest }: Props) {
  const share = max > min ? (Math.min(Math.max(value, min), max) - min) / (max - min) : 0;
  // The thumb is 26px wide and stops at the track's ends, so the fill has to follow its centre.
  const fill = `calc(13px + (100% - 26px) * ${share})`;
  return (
    <input
      {...rest}
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={e => onChange(Number(e.target.value))}
      className={"slider " + className}
      style={{ "--fill": fill } as CSSProperties}
    />
  );
}
