import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const SimpleChart = ({ stock }) => {
  const [period, setPeriod] = useState('oneMonth');

  const periods = [
    { key: 'oneWeek', label: '1주' },
    { key: 'oneMonth', label: '1개월' },
    { key: 'threeMonths', label: '3개월' }
  ];

  const chartData = stock.chartData[period];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return `${date.getMonth() + 1}/${date.getDate()}`;
            }}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value) => [`₩${value.toLocaleString()}`, '가격']}
            labelFormatter={(label) => {
              const date = new Date(label);
              return `${date.getMonth() + 1}월 ${date.getDate()}일`;
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="flex justify-center gap-2 mt-4">
        {periods.map(p => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              period === p.key
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SimpleChart;
