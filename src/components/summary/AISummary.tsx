import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';
import { aiSummary } from '@/data/mockData';

export function AISummary() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Overall Analysis
          </CardTitle>
          <CardDescription>AI-generated summary of stakeholder feedback</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">{aiSummary.overall}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Key Insights
          </CardTitle>
          <CardDescription>Major themes and patterns identified</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {aiSummary.keyInsights.map((insight, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-foreground leading-relaxed">{insight}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-primary" />
            Recommendations
          </CardTitle>
          <CardDescription>Suggested actions based on feedback analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {aiSummary.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                <Badge variant="outline" className="text-xs font-mono mt-0.5">
                  {index + 1}
                </Badge>
                <p className="text-sm text-foreground leading-relaxed">{recommendation}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}