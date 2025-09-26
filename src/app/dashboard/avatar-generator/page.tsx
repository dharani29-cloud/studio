'use client';

import { useFormState } from 'react-dom';
import Image from 'next/image';
import { createAvatar, type AvatarState } from '@/lib/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useFormStatus } from 'react-dom';

function ResultDisplay({ state }: { state: AvatarState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return <Skeleton className="aspect-square w-full rounded-lg" />;
  }
  
  if (state.data?.avatarDataUri) {
    return (
      <div className="aspect-square relative w-full">
        <Image
          src={state.data.avatarDataUri}
          alt="Generated avatar"
          fill
          className="rounded-lg object-cover"
        />
      </div>
    );
  }

  return (
    <Alert>
      <ImageIcon className="h-4 w-4" />
      <AlertTitle>Waiting for prompt</AlertTitle>
      <AlertDescription>
        Enter a detailed prompt and click "Generate Avatar" to see the result.
      </AlertDescription>
    </Alert>
  );
}

export default function AvatarGeneratorPage() {
  const initialState: AvatarState = {};
  const [state, dispatch] = useFormState(createAvatar, initialState);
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
          title="Avatar Generator"
          description="Create a unique, AI-generated avatar from a text prompt."
        />
        <Card className="mt-4">
          <CardHeader>
            <CardTitle>Avatar Description</CardTitle>
            <CardDescription>
              Describe the avatar you want to create in detail.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="prompt">Prompt</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="e.g., A photorealistic portrait of a 30-year-old software engineer with glasses, smiling, outdoor setting, natural light."
                className="min-h-[120px]"
              />
              {state.errors?.prompt && <p className="text-sm font-medium text-destructive">{state.errors.prompt[0]}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton pendingText="Generating...">Generate Avatar</SubmitButton>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-3">
         <Card>
            <CardHeader>
                <CardTitle>Generated Avatar</CardTitle>
                <CardDescription>The AI-generated avatar will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              <ResultDisplay state={state} />
            </CardContent>
         </Card>
      </div>
    </form>
  );
}
