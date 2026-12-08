interface PieChartProps {
  data: {
    name: string
    value: number
    color: string
  }[]
}

export function PieChart({ data }: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let cumulativePercent = 0
  
  return (
    <svg viewBox="0 0 100 100" className="w-full h-40">
      {data.map((item, i) => {
        const percent = (item.value / total) * 100
        const startX = 50 + 50 * Math.cos(2 * Math.PI * cumulativePercent / 100)
        const startY = 50 + 50 * Math.sin(2 * Math.PI * cumulativePercent / 100)
        cumulativePercent += percent
        const endX = 50 + 50 * Math.cos(2 * Math.PI * cumulativePercent / 100)
        const endY = 50 + 50 * Math.sin(2 * Math.PI * cumulativePercent / 100)
        
        const largeArcFlag = percent > 50 ? 1 : 0
        
        const pathData = [
          `M 50 50`,
          `L ${startX} ${startY}`,
          `A 50 50 0 ${largeArcFlag} 1 ${endX} ${endY}`,
          'Z'
        ].join(' ')
        
        return (
          <path 
            key={i}
            d={pathData}
            fill={item.color}
          />
        )
      })}
      <circle cx="50" cy="50" r="30" fill="white" />
      <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="12">
        {total}
      </text>
    </svg>
  )
}

interface BarChartProps {
  data: {
    day: string
    value: number
  }[]
}

export function BarChart({ data }: BarChartProps) {
  const maxValue = Math.max(...data.map(item => item.value), 0)
  
  return (
    <svg viewBox="0 0 100 50" className="w-full h-40">
      {data.map((item, i) => {
        const barHeight = (item.value / maxValue) * 40
        const barWidth = 10
        const barX = 10 + i * 12
        const barY = 45 - barHeight
        
        return (
          <g key={i}>
            <rect 
              x={barX}
              y={barY}
              width={barWidth}
              height={barHeight}
              fill="#1e40af"
            />
            <text 
              x={barX + barWidth / 2} 
              y="48" 
              textAnchor="middle" 
              fontSize="3"
            >
              {item.day}
            </text>
            <text 
              x={barX + barWidth / 2} 
              y={barY - 2} 
              textAnchor="middle" 
              fontSize="3"
            >
              {item.value}
            </text>
          </g>
        )
      })}
    </svg>
  )
}