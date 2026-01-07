import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { IconType } from 'react-icons';

export type ChangeType = string | 'positive' | 'negative' | 'neutral';
export type color = 'blue' | 'green' | 'orange' | 'purple' | 'red'

interface StatsCardProps {
  title: string;
  value: number | string;
  change: number | string;
  changeType: ChangeType;
  icon: IconType;
  color:color ;
  comparisonLabel?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  color,
  comparisonLabel,
}) => {
  const colorClasses = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100' },
    red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
  };

  const colors = colorClasses[color];

  const renderTrendIcon = () => {
    switch (changeType) {
      case 'positive':
        return <TrendingUp size={16} className="text-green-500 mr-1" />;
      case 'negative':
        return <TrendingDown size={16} className="text-red-500 mr-1" />;
      default:
        return <Minus size={16} className="text-gray-400 mr-1" />;
    }
  };

  const changeColor =
    changeType === 'positive'
      ? 'text-green-600'
      : changeType === 'negative'
      ? 'text-red-600'
      : 'text-gray-500';

  return (
    <div
      className={`bg-white p-6 rounded-xl shadow-sm border ${colors.border} hover:shadow-md transition-all duration-200`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
          <div className="flex items-center">
            {renderTrendIcon()}
            <span className={`text-sm font-medium ${changeColor}`}>{change}</span>
            {comparisonLabel && (
              <span className="text-sm text-gray-500 ml-1">{comparisonLabel}</span>
            )}
          </div>
        </div>
        <div className={`p-3 rounded-lg ${colors.bg}`}>
          <Icon size={24} className={colors.text} />
        </div>
      </div>
    </div>
  );
};
