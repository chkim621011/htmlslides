"use client";

export function ProgressBar({ index, count }: { index: number; count: number }) {
  const ratio = count === 0 ? 0 : (index + 1) / count;
  return (
    <div
      className="track"
      role="progressbar"
      aria-label="进度"
      aria-valuemin={count === 0 ? 0 : 1}
      aria-valuemax={count}
      aria-valuenow={count === 0 ? 0 : index + 1}
    >
      <div className="fill" style={{ width: ratio * 100 + "%" }} />
    </div>
  );
}
