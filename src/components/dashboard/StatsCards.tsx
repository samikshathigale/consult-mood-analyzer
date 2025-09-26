import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, MessageCircle, Zap, HelpCircle } from 'lucide-react';
import { sentimentStats } from '@/data/mockData';
import { useSettings } from '@/contexts/SettingsContext';
import { useEffect } from 'react';

export function StatsCards() {
  const { settings } = useSettings();
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (settings.autoRefresh) {
      interval = setInterval(() => {
        // In a real app, this would refetch data
        console.log('Auto-refreshing dashboard data...');
      }, 30000); // Refresh every 30 seconds
    }
    return () => clearInterval(interval);
  }, [settings.autoRefresh]);

  const positivePercentage = Math.round((sentimentStats.positive / sentimentStats.total) * 100);
  const negativePercentage = Math.round((sentimentStats.negative / sentimentStats.total) * 100);
  const neutralPercentage = Math.round((sentimentStats.neutral / sentimentStats.total) * 100);
  const sarcasticPercentage = Math.round((sentimentStats.sarcastic / sentimentStats.total) * 100);
  const inquiryPercentage = Math.round((sentimentStats.inquiry / sentimentStats.total) * 100);

  const stats = [
    {
      title: "Total Comments",
      value: sentimentStats.total.toString(),
      icon: MessageCircle,
      description: "Total feedback received",
      trend: null,
    },
    {
      title: "Positive Sentiment",
      value: `${positivePercentage}%`,
      icon: TrendingUp,
      description: `${sentimentStats.positive} positive comments`,
      trend: "up",
      color: "positive",
    },
    {
      title: "Negative Sentiment", 
      value: `${negativePercentage}%`,
      icon: TrendingDown,
      description: `${sentimentStats.negative} negative comments`,
      trend: "down",
      color: "negative",
    },
    {
      title: "Neutral Sentiment",
      value: `${neutralPercentage}%`,
      icon: Minus,
      description: `${sentimentStats.neutral} neutral comments`,
      trend: "neutral",
      color: "neutral",
    },
    {
      title: "Sarcastic Sentiment",
      value: `${sarcasticPercentage}%`,
      icon: Zap,
      description: `${sentimentStats.sarcastic} sarcastic comments`,
      trend: "sarcastic",
      color: "sarcastic",
    },
    {
      title: "Inquiry Sentiment",
      value: `${inquiryPercentage}%`,
      icon: HelpCircle,
      description: `${sentimentStats.inquiry} inquiry comments`,
      trend: "inquiry",
      color: "inquiry",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                {stat.color && (
                  <Badge 
                    variant="secondary" 
                    className={`
                      ${stat.color === 'positive' ? 'bg-positive-light text-positive border-positive/20' : ''}
                      ${stat.color === 'negative' ? 'bg-negative-light text-negative border-negative/20' : ''}
                      ${stat.color === 'neutral' ? 'bg-neutral-light text-neutral-foreground border-neutral/20' : ''}
                      ${stat.color === 'sarcastic' ? 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/30' : ''}
                      ${stat.color === 'inquiry' ? 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800/30' : ''}
                    `}
                  >
                    {stat.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
                    {stat.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
                    {stat.trend === 'neutral' && <Minus className="w-3 h-3 mr-1" />}
                    {stat.trend === 'sarcastic' && <Zap className="w-3 h-3 mr-1" />}
                    {stat.trend === 'inquiry' && <HelpCircle className="w-3 h-3 mr-1" />}
                    {stat.color}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}