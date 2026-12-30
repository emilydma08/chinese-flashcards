export default function Track({ value, max, label }) {
  const percent = max ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className="track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
      <div className="fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
