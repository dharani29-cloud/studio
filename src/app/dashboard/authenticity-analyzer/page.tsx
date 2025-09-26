'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { analyzeAuthenticity, type AnalysisState } from '@/lib/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldCheck, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useExport } from '@/lib/hooks';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

function ResultDisplay({ state }: { state: AnalysisState }) {
    const { pending } = useFormStatus();
    const { exportData } = useExport();
  
    const handleExport = () => {
      if (state.data) {
        exportData(state.data, 'analysis-report.json');
      }
    };

    const getScoreColor = (score: number) => {
        if (score > 75) return 'bg-green-500';
        if (score > 40) return 'bg-yellow-500';
        return 'bg-red-500';
    }

    if (pending) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
        )
    }
    
    if (state.data) {
      return (
        <div className="space-y-6">
            <div className="flex justify-end gap-2">
                <Button variant="ghost" size="icon" onClick={handleExport}><Download className="h-4 w-4" /></Button>
            </div>
            <div>
                <Label>Authenticity Score</Label>
                <div className='flex items-center gap-4 mt-2'>
                    <Progress value={state.data.authenticityScore} className="w-full [&>div]:bg-primary" />
                    <span className="font-bold text-lg">{state.data.authenticityScore}%</span>
                </div>
            </div>
            <div>
                <h3 className="font-semibold mb-2">Flagged Patterns</h3>
                {state.data.flaggedPatterns.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {state.data.flaggedPatterns.map((pattern, index) => (
                            <Badge key={index} variant="destructive">{pattern}</Badge>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">No specific patterns flagged. Looks good!</p>
                )}
            </div>
             <div>
                <h3 className="font-semibold mb-2">Suggested Adjustments</h3>
                <p className="text-sm p-4 bg-muted rounded-md">{state.data.suggestedAdjustments}</p>
            </div>
        </div>
      );
    }
  
    return (
      <Alert>
        <ShieldCheck className="h-4 w-4" />
        <AlertTitle>Waiting for analysis</AlertTitle>
        <AlertDescription>
          Provide profile and behavior details and click "Analyze" to see the report.
        </AlertDescription>
      </Alert>
    );
  }

export default function AuthenticityAnalyzerPage() {
  const initialState: AnalysisState = {};
  const [state, dispatch] = useFormState(analyzeAuthenticity, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: 'Success',
        description: state.message,
      });
    } else if (state.message && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch} className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <PageHeader
          title="Authenticity Analyzer"
          description="Analyze an account for patterns that trigger fake account detection."
        />
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Account Data</CardTitle>
            <CardDescription>
              Paste the profile details and describe its behavior.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profileDetails">Profile Details</Label>
              <Textarea
                id="profileDetails"
                name="profileDetails"
                placeholder="Paste the full profile details, including name, bio, posts, and any other relevant text."
                className="min-h-[150px]"
              />
              {state.errors?.profileDetails && <p className="text-sm font-medium text-destructive">{state.errors.profileDetails[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="behavioralPatterns">Behavioral Patterns</Label>
              <Textarea
                id="behavioralPatterns"
                name="behavioralPatterns"
                placeholder="Describe the account's behavior. e.g., Posts twice a day, follows 100 new accounts per day, only likes posts with specific hashtags, comments are generic."
                className="min-h-[150px]"
              />
              {state.errors?.behavioralPatterns && <p className="text-sm font-medium text-destructive">{state.errors.behavioralPatterns[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton pendingText="Analyzing...">Analyze Authenticity</SubmitButton>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-3">
         <Card className="h-full">
            <CardHeader>
                <CardTitle>Analysis Report</CardTitle>
                <CardDescription>The authenticity report will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
               <ResultDisplay state={state} />
            </CardContent>
         </Card>
      </div>
    </form>
  );
}
