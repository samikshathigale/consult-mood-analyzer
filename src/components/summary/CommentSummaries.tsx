import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, User, MessageSquare } from 'lucide-react';
import { mockComments, Comment } from '@/data/mockData';

function getSentimentColor(sentiment: Comment['sentiment']) {
  switch (sentiment) {
    case 'positive':
      return 'bg-positive-light text-positive border-positive/20';
    case 'negative':
      return 'bg-negative-light text-negative border-negative/20';
    case 'neutral':
      return 'bg-neutral-light text-neutral-foreground border-neutral/20';
    case 'sarcastic':
      return 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/30';
    case 'inquiry':
      return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800/30';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

function generateCommentSummary(comment: Comment): string {
  const words = comment.content.split(' ');
  if (words.length <= 20) return comment.content;
  
  // Extract key phrases based on sentiment and category
  const keyPhrases = [];
  
  if (comment.sentiment === 'positive') {
    keyPhrases.push('Expresses support');
  } else if (comment.sentiment === 'negative') {
    keyPhrases.push('Raises concerns');
  } else if (comment.sentiment === 'sarcastic') {
    keyPhrases.push('Expresses skepticism sarcastically');
  } else if (comment.sentiment === 'inquiry') {
    keyPhrases.push('Requests specific information');
  } else {
    keyPhrases.push('Seeks clarification');
  }
  
  keyPhrases.push(`regarding ${comment.category.toLowerCase()}`);
  
  // Add specific context based on content keywords
  const content = comment.content.toLowerCase();
  if (content.includes('environment')) keyPhrases.push('with environmental focus');
  if (content.includes('budget')) keyPhrases.push('about budget implications');
  if (content.includes('community')) keyPhrases.push('from community perspective');
  if (content.includes('timeline')) keyPhrases.push('requesting timeline details');
  
  return keyPhrases.join(' ') + '.';
}

export function CommentSummaries() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          Individual Comment Summaries
        </CardTitle>
        <CardDescription>AI-generated summary for each stakeholder comment</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockComments.map((comment) => (
          <div key={comment.id} className="border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{comment.author}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(comment.timestamp).toLocaleDateString()}</span>
                    <Badge variant="outline" className="text-xs">
                      {comment.category}
                    </Badge>
                  </div>
                </div>
              </div>
              <Badge className={getSentimentColor(comment.sentiment)}>
                {comment.sentiment.charAt(0).toUpperCase() + comment.sentiment.slice(1)}
              </Badge>
            </div>
            
            <div className="bg-muted/30 rounded-md p-3">
              <h4 className="text-sm font-medium text-foreground mb-2">Summary:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {generateCommentSummary(comment)}
              </p>
            </div>
            
            <div className="text-xs text-muted-foreground">
              Confidence: {Math.round(comment.confidence * 100)}% • 
              Original length: {comment.content.split(' ').length} words
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}