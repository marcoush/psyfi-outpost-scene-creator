export function Slider({ value, onValueChange, min = 0, max = 5 }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      value={value?.[0] ?? 0}
      onChange={(e) => onValueChange([Number(e.target.value)])}
      className="w-full"
    />
  );
}