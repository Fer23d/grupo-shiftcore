export default function Flag({ code, className = '' }) {
  const common = { className: `flag ${className}`, viewBox: '0 0 24 16', width: 24, height: 16, 'aria-hidden': true, focusable: 'false' }

  if (code === 'BR') {
    return (
      <svg {...common}>
        <rect width="24" height="16" fill="#009c3b" />
        <path d="M12 2.2 21.4 8 12 13.8 2.6 8Z" fill="#ffdf00" />
        <circle cx="12" cy="8" r="3.4" fill="#002776" />
        <path d="M8.8 7.2c2.2-.5 4.6-.2 6.5 1" stroke="#fff" strokeWidth=".7" fill="none" />
      </svg>
    )
  }

  if (code === 'US') {
    return (
      <svg {...common}>
        <rect width="24" height="16" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={(i * 16) / 13} width="24" height={16 / 13} fill="#b22234" />
        ))}
        <rect width="10.5" height="8.6" fill="#3c3b6e" />
        {[1.6, 4.2, 6.8, 9.4].map((x) =>
          [1.5, 3.6, 5.7].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".42" fill="#fff" />),
        )}
      </svg>
    )
  }

  return (
    <svg {...common}>
      <rect width="24" height="16" fill="#c60b1e" />
      <rect y="4" width="24" height="8" fill="#ffc400" />
    </svg>
  )
}
