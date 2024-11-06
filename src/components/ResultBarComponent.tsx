import React from 'react';

interface BarComponentProps {
  totalTest: number;
  passedTest: number;
}

const levels = [
  { label: 'A', color: '#34D399' },
  { label: 'B', color: '#3B82F6' },
  { label: 'C', color: '#FBBF24' },
  { label: 'D', color: '#F97316' }, 
  { label: 'E', color: '#EF4444' },
];

const ResultBarComponent: React.FC<BarComponentProps> = ({ totalTest, passedTest }) => {
  const getPassedLevel = () => {
    const percentage = (passedTest / totalTest) * 100;

    if (percentage <= 20) return 4; // E
    if (percentage <= 40) return 3; // D
    if (percentage <= 60) return 2; // C
    if (percentage <= 99) return 1; // B
    return 0; // A
  };

  const passedLevelIndex = getPassedLevel();

  return (
    <div className="flex justify-start items-center mt-8">
      {levels.map((level, index) => (
        <div
          key={level.label}
          className={`w-12 h-12 flex justify-center items-center text-white transition-all duration-300 ${
            index === passedLevelIndex ? 'scale-125' : ''
          }`}
          style={{ backgroundColor: level.color }}
        >
          {level.label}
        </div>
      ))}
    </div>
  );
};

export default ResultBarComponent;
