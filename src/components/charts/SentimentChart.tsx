import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sentimentTrends, categoryBreakdown } from '@/data/mockData';
import { useSettings } from '@/contexts/SettingsContext';

const SENTIMENT_COLORS = {
  positive: 'hsl(var(--positive))',
  negative: 'hsl(var(--negative))',
  neutral: 'hsl(var(--neutral))',
  sarcastic: 'hsl(280 60% 50%)',
  inquiry: 'hsl(30 80% 55%)',
};

export function SentimentTrendsChart() {
  const { settings } = useSettings();
  
  const chartTheme = settings.darkCharts ? {
    background: 'hsl(var(--card))',
    grid: 'hsl(var(--border))',
    text: 'hsl(var(--card-foreground))',
  } : {
    background: 'hsl(var(--background))',
    grid: 'hsl(var(--muted))',
    text: 'hsl(var(--foreground))',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Trends</CardTitle>
        <CardDescription>Daily sentiment analysis over the past week</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sentimentTrends} style={{ backgroundColor: chartTheme.background }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.grid} />
            <XAxis 
              dataKey="date" 
              stroke={chartTheme.text}
              fontSize={12}
              tickFormatter={(value) => new Date(value).getDate().toString()}
            />
            <YAxis stroke={chartTheme.text} fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: settings.darkCharts ? 'hsl(var(--popover))' : 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: chartTheme.text,
              }}
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <Bar dataKey="positive" stackId="a" fill={SENTIMENT_COLORS.positive} />
            <Bar dataKey="neutral" stackId="a" fill={SENTIMENT_COLORS.neutral} />
            <Bar dataKey="negative" stackId="a" fill={SENTIMENT_COLORS.negative} />
            <Bar dataKey="sarcastic" stackId="a" fill={SENTIMENT_COLORS.sarcastic} />
            <Bar dataKey="inquiry" stackId="a" fill={SENTIMENT_COLORS.inquiry} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function CategorySentimentChart() {
  const { settings } = useSettings();
  
  const chartTheme = settings.darkCharts ? {
    background: 'hsl(var(--card))',
    text: 'hsl(var(--card-foreground))',
  } : {
    background: 'hsl(var(--background))',
    text: 'hsl(var(--foreground))',
  };

  const pieData = categoryBreakdown.map(item => ({
    name: item.name,
    value: item.positive + item.neutral + item.negative + item.sarcastic + item.inquiry,
    positive: item.positive,
    negative: item.negative,
    neutral: item.neutral,
    sarcastic: item.sarcastic,
    inquiry: item.inquiry,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment by Category</CardTitle>
        <CardDescription>Feedback distribution across different categories</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart style={{ backgroundColor: chartTheme.background }}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`hsl(${200 + index * 40} 70% 50%)`} 
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: settings.darkCharts ? 'hsl(var(--popover))' : 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: chartTheme.text,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}