import type React from "react"
import { FaStar } from "react-icons/fa"

interface ResultBarsProps {
  passedTests: number
  totalTests: number
}

export const ResultBars: React.FC<ResultBarsProps> = ({ passedTests, totalTests }) => {
  // Generate color palette based on position (best to worst)
  const generateColor = (index: number, total: number): string => {
    // Special case for single bar
    if (total === 1) {
      return passedTests === 0 ? "bg-red-500" : "bg-green-500"
    }

    const colors = [
      "bg-green-500", // Best
      "bg-blue-500",
      "bg-cyan-500",
      "bg-yellow-500",
      "bg-orange-500",
      "bg-red-500", // Worst
      "bg-red-600", // Even worse if more bars
      "bg-red-700",
      "bg-red-800",
      "bg-red-900",
    ]

    if (total <= colors.length) {
      return colors[index]
    }

    // For more bars than predefined colors, interpolate
    const colorIndex = Math.floor((index / (total - 1)) * (colors.length - 1))
    return colors[Math.min(colorIndex, colors.length - 1)]
  }

  // Generate bars dynamically based on totalTests
  const generateBars = () => {
    const bars = []

    for (let i = totalTests; i >= 1; i--) {
      const isLowestCategory = i === 1
      bars.push({
        score: i,
        label: isLowestCategory ? `${i} or less of ${totalTests}` : `${i} of ${totalTests}`,
        color: generateColor(totalTests - i, totalTests),
      })
    }

    return bars
  }

  const bars = generateBars()

  // Determine which bar should show the star
  const getStarPosition = () => {
    if (passedTests >= 1) {
      // Find the exact match or the "1 or less" category
      return passedTests === 1 ? 1 : passedTests
    }
    return 1 // Default to lowest category
  }

  const starScore = getStarPosition()

  return (
    <div className="flex flex-col space-y-2">
      {bars.map((bar) => (
        <div key={bar.score} className="flex items-center">
          <div className="w-full">
            <div className="flex items-center">
              {/* Label */}
              <div className="font-semibold w-32 text-sm flex items-center">
                <span>{bar.label}</span>
                {(passedTests >= 1 && passedTests === bar.score) || (passedTests < 1 && bar.score === 1) ? (
                  <FaStar className="text-yellow-500 ml-2" size={20} />
                ) : (
                  <div className="w-5 ml-2" />
                )}
              </div>

              {/* Bar */}
              <div className="flex-1 h-6 ml-4 bg-gray-300 rounded-full">
                <div
                  className={`${bar.color} h-full rounded-full transition-all duration-300`}
                  style={{ width: `${(bar.score / totalTests) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}