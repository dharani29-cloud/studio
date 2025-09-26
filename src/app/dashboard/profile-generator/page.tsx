'use client';

import { useFormState } from 'react-dom';
import { createProfile, type ProfileState } from '@/lib/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Copy, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useExport } from '@/lib/hooks';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function ProfileGeneratorPage() {
  const initialState: ProfileState = {};
  const [state, dispatch] = useFormState(createProfile, initialState);
  const { toast } = useToast();
  const { exportData } = useExport();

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

  const handleCopy = () => {
    if (state.data?.profileDetails) {
      navigator.clipboard.writeText(state.data.profileDetails);
      toast({ title: 'Copied to clipboard!' });
    }
  };

  const handleExport = () => {
    if (state.data) {
        exportData(state.data, 'profile.json');
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <PageHeader
          title="Profile Generator"
          description="Create a realistic social media profile using AI."
        />
        <form action={dispatch}>
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Profile Criteria</CardTitle>
              <CardDescription>
                Provide some basic details to generate a unique profile.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="e.g., Alex Doe" />
                {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="e.g., A short bio about their personality and job."
                />
                 {state.errors?.bio && <p className="text-sm font-medium text-destructive">{state.errors.bio[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Interests</Label>
                <Input
                  id="interests"
                  name="interests"
                  placeholder="e.g., hiking, coding, jazz music"
                />
                 {state.errors?.interests && <p className="text-sm font-medium text-destructive">{state.errors.interests[0]}</p>}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton pendingText="Generating...">Generate Profile</SubmitButton>
            </CardFooter>
          </Card>
        </form>
      </div>

      <div className="lg:col-span-3">
         <Card className="h-full">
            <CardHeader>
                <CardTitle>Generated Profile</CardTitle>
                <CardDescription>The AI-generated profile details will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
                {state.data ? (
                    <div className="space-y-4">
                         <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={handleCopy}><Copy className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={handleExport}><Download className="h-4 w-4" /></Button>
                        </div>
                        <pre className="p-4 bg-muted rounded-md whitespace-pre-wrap font-sans text-sm">{state.data.profileDetails}</pre>
                    </div>
                ) : (
                    <Alert>
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Waiting for input</AlertTitle>
                        <AlertDescription>
                            Fill out the form and click "Generate Profile" to see the results.
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
