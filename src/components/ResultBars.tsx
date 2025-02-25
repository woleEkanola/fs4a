import React from 'react';
import { FaStar } from 'react-icons/fa';

interface ResultBarsProps {
  passedTests: number;
}

const ResultBars: React.FC<ResultBarsProps> = ({ passedTests }) => {
  const maxTests = 7;

  const bars = [
    { score: 7, label: '7 of 7', color: 'bg-green-500' },
    { score: 6, label: '6 of 7', color: 'bg-blue-500' },
    { score: 5, label: '5 of 7', color: 'bg-yellow-500' },
    { score: 4, label: '4 of 7', color: 'bg-orange-500' },
    { score: 3, label: '3 or less of 7', color: 'bg-red-500' },
  ];

  return (
    <div className="flex flex-col space-y-2">
      {bars.map((bar) => (
        <div key={bar.score} className="flex items-center">

          <div className="w-full">
            <div className="flex items-center">
              {/* Label */}
              <div className="font-semibold w-28 text-sm flex items-center">
                  <span >{bar.label}</span>
                  {(passedTests >= 3 && passedTests === bar.score) || (passedTests < 3 && bar.score === 3) ? (
                              <FaStar className="text-black ml-4" size={36} />
                            ) : (
                              <div className="w-4" />
                            )}
              </div>
              
              {/* Bar */}
              <div className="flex-1 h-6 ml-4 bg-gray-300 rounded-full">
                <div
                  className={`${bar.color} h-full rounded-full`}
                  style={{ width: `${(bar.score / maxTests) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ResultBars;
