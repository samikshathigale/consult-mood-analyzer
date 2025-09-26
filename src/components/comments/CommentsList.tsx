import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, User } from 'lucide-react';
import { mockComments, Comment } from '@/data/mockData';
import { useSettings } from '@/contexts/SettingsContext';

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

function getSentimentLabel(sentiment: Comment['sentiment']) {
  return sentiment.charAt(0).toUpperCase() + sentiment.slice(1);
}

export function CommentsList() {
  const { settings } = useSettings();
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(mockComments.length / settings.commentsPerPage);
  
  const startIndex = (currentPage - 1) * settings.commentsPerPage;
  const paginatedComments = mockComments.slice(startIndex, startIndex + settings.commentsPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [settings.commentsPerPage, currentPage, totalPages]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Comments</CardTitle>
        <CardDescription>Latest feedback from stakeholders</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {paginatedComments.map((comment) => (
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
              <div className="flex items-center space-x-2">
                <Badge className={getSentimentColor(comment.sentiment)}>
                  {getSentimentLabel(comment.sentiment)}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {Math.round(comment.confidence * 100)}%
                </span>
              </div>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              {comment.content}
            </p>
          </div>
        ))}
        
        {/* Pagination */}
        <div className="flex justify-between items-center pt-4 border-t">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + settings.commentsPerPage, mockComments.length)} of {mockComments.length} comments
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
            >
              Next
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}