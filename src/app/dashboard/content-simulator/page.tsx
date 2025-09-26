'use client';

import { useFormState, useFormStatus } from 'react-dom';
import Image from 'next/image';
import { simulateContent, type ContentState } from '@/lib/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FileText, Copy, Download, UserCircle, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useExport } from '@/lib/hooks';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

function ResultDisplay({ state }: { state: ContentState }) {
    const { pending } = useFormStatus();
    const { exportData } = useExport();
    const { toast } = useToast();
  
    const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
      toast({ title: 'Copied to clipboard!' });
    };
  
    const handleExport = () => {
      if (state.data) {
        exportData(state.data, 'simulated-content.json');
      }
    };

    if (pending) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="aspect-video w-full" />
            </div>
        );
    }
    
    if (state.data) {
      return (
        <div className="space-y-4">
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="icon" onClick={handleExport}><Download className="h-4 w-4" /></Button>
          </div>
          <Card>
            <CardHeader className='flex-row items-center gap-4'>
                <UserCircle className='h-8 w-8 text-muted-foreground'/>
                <div>
                    <CardTitle>Simulated Post</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-start">
                  <p className="text-sm">{state.data.textPost}</p>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(state.data!.textPost)}><Copy className="h-4 w-4" /></Button>
              </div>
              {state.data.imageDataUri && (
                <div className="aspect-video relative w-full">
                  <Image
                    src={state.data.imageDataUri}
                    alt={state.data.imagePrompt || "Generated image for post"}
                    fill
                    className="rounded-lg object-cover border"
                  />
                </div>
              )}
            </CardContent>
            <CardFooter>
                 <p className="text-xs text-muted-foreground italic">Image Prompt: {state.data.imagePrompt}</p>
            </CardFooter>
          </Card>
        </div>
      );
    }
  
    return (
      <Alert>
        <FileText className="h-4 w-4" />
        <AlertTitle>Waiting for input</AlertTitle>
        <AlertDescription>
          Fill out the form and click "Simulate Content" to see the results.
        </AlertDescription>
      </Alert>
    );
  }

export default function ContentSimulatorPage() {
  const initialState: ContentState = {};
  const [state, dispatch] = useFormState(simulateContent, initialState);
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
          title="Content Simulator"
          description="Generate a social media post with text and an image."
        />
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Simulation Criteria</CardTitle>
            <CardDescription>
              Provide a profile and topic to generate a relevant post.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accountProfile">Account Profile</Label>
              <Textarea
                id="accountProfile"
                name="accountProfile"
                placeholder="Describe the account persona. e.g., A cheerful travel blogger focused on budget-friendly adventures in Southeast Asia."
                className="min-h-[100px]"
              />
              {state.errors?.accountProfile && <p className="text-sm font-medium text-destructive">{state.errors.accountProfile[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contentTopic">Content Topic</Label>
              <Textarea
                id="contentTopic"
                name="contentTopic"
                placeholder="e.g., Sharing a recent experience at a street food market in Bangkok."
              />
               {state.errors?.contentTopic && <p className="text-sm font-medium text-destructive">{state.errors.contentTopic[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton pendingText="Simulating...">Simulate Content</SubmitButton>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-3">
         <Card className="h-full">
            <CardHeader>
                <CardTitle>Generated Content</CardTitle>
                <CardDescription>The AI-generated post will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
               <ResultDisplay state={state} />
            </CardContent>
         </Card>
      </div>
    </form>
  );
}
