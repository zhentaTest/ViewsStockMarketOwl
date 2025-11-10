const KeyMetrics = ({ stock }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-900 mb-4">핵심 지표</h3>

      <div className="space-y-6">
        {stock.metrics.map((metric, index) => (
          <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{metric.icon}</span>
              <span className="text-base font-medium text-gray-700">{metric.label}</span>
            </div>
            <p className="text-xl font-bold text-gray-900 mb-1 ml-9">{metric.value}</p>
            <p className="text-sm text-gray-600 ml-9">{metric.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyMetrics;
