import { ITestResultArray } from '@/app/(home-section)/home/catfish-aquaponic/page';
import React from 'react';

interface TestResultBarProps {
    item: ITestResultArray;
}

const TestResultBar: React.FC<TestResultBarProps> = ({ item }) => {
    const totalTests = item.passing_test + item.failing_test;
    const passedPercentage = totalTests > 0 ? (item.passing_test / totalTests) * 100 : 0;

    let passedColor;
    if (item.summary === 'failed') {
        passedColor = 'bg-red-500';
    } else if (passedPercentage < 30) {
        passedColor = 'bg-red-500';
    } else if (passedPercentage > 70) {
        passedColor = 'bg-green-500';
    } else {
        passedColor = 'bg-blue-500';
    }

    return (
        <div className="mb-4">
            <div className="bg-gray-200 h-8 rounded-full relative">
                <div
                    className={`${passedColor} h-8 rounded-full flex items-center justify-center`}
                    style={{
                        width: `${passedPercentage}%`,
                    }}
                >
                    <span className={` text-white font-semibold text-center ${passedPercentage === 0 && "ml-12"}`}>
                        {Math.round(passedPercentage)}%
                    </span>
                </div>
            </div>

            <p className="text-center text-xs">
                {item.passing_test} out of {totalTests} passed
            </p>

            <p className="text-center font-bold text-xs">
                {item.summary === 'passed' ? 'Product is good for consumption' : 'Product is bad for consumption'}
            </p>
        </div>
    );
};

export default TestResultBar;
