
'use client';

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Heart,
  AirVent,
  Droplets,
  PenSquare,
  Sparkles,
  Loader2,
  BrainCircuit,
  Lock,
  AlertTriangle,
  MapPin,
  Trash2,
  HeartHandshake,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { getReflection } from './actions';
import type { JournalEntry } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const journalFormSchema = z.object({
  journalEntry: z.string().min(10, { message: 'Journal entry must be at least 10 characters long.' }),
  mood: z.string().min(2, { message: 'Please enter your mood.' }),
  heartRate: z.coerce.number().positive({ message: 'Must be a positive number.' }),
  bloodPressure: z.string().regex(/^\d{2,3}\/\d{2,3}$/, { message: 'Format must be e.g., 120/80' }),
  oxygenLevel: z.coerce.number().min(80).max(100, { message: 'Must be between 80 and 100.' }),
  cholesterolLevel: z.coerce.number().positive({ message: 'Must be a positive number.' }),
  relationshipThoughts: z.string().optional(),
});

type JournalFormValues = z.infer<typeof journalFormSchema>;

const STRESS_THRESHOLD = 75;

export default function JournalPage() {
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmittedToday, setHasSubmittedToday] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem('journalEntries');
      if (storedEntries) {
        const parsedEntries: JournalEntry[] = JSON.parse(storedEntries);
        // Dates need to be reconstructed
        const entriesWithDates = parsedEntries.map(entry => ({
          ...entry,
          date: new Date(entry.date),
        }));
        setJournalEntries(entriesWithDates);

        if (entriesWithDates.length > 0) {
            const lastEntryDate = entriesWithDates[0].date;
            const today = new Date();
            if (lastEntryDate.toDateString() === today.toDateString()) {
                setHasSubmittedToday(true);
            }
        }
      }
    } catch (error) {
      console.error("Failed to parse journal entries from localStorage", error);
    }
  }, []);

  const form = useForm<JournalFormValues>({
    resolver: zodResolver(journalFormSchema),
    defaultValues: {
      journalEntry: '',
      mood: '',
      heartRate: 70,
      bloodPressure: '120/80',
      oxygenLevel: 98,
      cholesterolLevel: 150,
      relationshipThoughts: '',
    },
  });
  
  useEffect(() => {
    if (hasSubmittedToday) {
      form.reset();
    }
  }, [hasSubmittedToday, form]);

  const onSubmit: SubmitHandler<JournalFormValues> = async (data) => {
    setIsLoading(true);
    const result = await getReflection(data);
    setIsLoading(false);

    if (result.success && result.data) {
      const newEntry: JournalEntry = {
        id: new Date().toISOString(),
        date: new Date(),
        input: data,
        reflection: result.data,
      };
      const updatedEntries = [newEntry, ...journalEntries];
      setJournalEntries(updatedEntries);
      setHasSubmittedToday(true);
      localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
      form.reset();
      toast({
        title: 'Reflection Generated',
        description: 'Your new journal entry and reflection are saved.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error,
      });
    }
  };

  const handleDeleteAllEntries = () => {
    localStorage.removeItem('journalEntries');
    setJournalEntries([]);
    setHasSubmittedToday(false);
    toast({
        title: 'All entries deleted.',
        description: 'Your journal is now empty.',
    })
  }

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="sticky top-24 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <PenSquare className="mr-2" /> New Entry
              </CardTitle>
              <CardDescription>
                Record your thoughts and health data to generate an AI reflection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {hasSubmittedToday ? (
                 <div className="flex flex-col items-center justify-center text-center p-8 rounded-lg bg-muted">
                    <Lock className="h-12 w-12 text-muted-foreground mb-4" />
                    <CardTitle className="font-headline text-xl">Entry Submitted</CardTitle>
                    <CardDescription className="mt-2">You have already submitted your journal for today. Please come back tomorrow to write a new entry.</CardDescription>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="journalEntry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Today's Thoughts</FormLabel>
                          <FormControl>
                            <Textarea placeholder="How was your day? What's on your mind?" {...field} rows={5} disabled={hasSubmittedToday} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="relationshipThoughts"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            <HeartHandshake className="inline h-4 w-4 mr-1" />
                            Relationship Thoughts (Optional)
                          </FormLabel>
                          <FormControl>
                            <Textarea placeholder="Any thoughts on your relationships today?" {...field} rows={3} disabled={hasSubmittedToday} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="mood"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Mood</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Grateful, Anxious, Hopeful" {...field} disabled={hasSubmittedToday} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="heartRate" render={({ field }) => (
                        <FormItem><FormLabel><Heart className="inline h-4 w-4 mr-1"/>Heart Rate</FormLabel><FormControl><Input type="number" {...field} disabled={hasSubmittedToday} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="bloodPressure" render={({ field }) => (
                        <FormItem><FormLabel><Droplets className="inline h-4 w-4 mr-1"/>Blood Pressure</FormLabel><FormControl><Input placeholder="120/80" {...field} disabled={hasSubmittedToday} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="oxygenLevel" render={({ field }) => (
                        <FormItem><FormLabel><AirVent className="inline h-4 w-4 mr-1"/>Oxygen</FormLabel><FormControl><Input type="number" {...field} disabled={hasSubmittedToday} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="cholesterolLevel" render={({ field }) => (
                        <FormItem><FormLabel><BrainCircuit className="inline h-4 w-4 mr-1"/>Cholesterol</FormLabel><FormControl><Input type="number" {...field} disabled={hasSubmittedToday} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                    <Button type="submit" disabled={isLoading || hasSubmittedToday} className="w-full">
                      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Generate Reflection
                    </Button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-headline">Past Entries</h2>
                {journalEntries.length > 0 && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete All
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete all of your journal entries.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDeleteAllEntries}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                )}
            </div>
          {journalEntries.length > 0 ? (
            <Accordion type="single" collapsible className="w-full space-y-4">
              {journalEntries.map((entry) => (
                <AccordionItem value={entry.id} key={entry.id} className="bg-card border rounded-lg shadow-sm">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex justify-between items-center w-full">
                      <span className="font-bold text-lg font-headline">
                        {entry.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                      <div className="flex items-center">
                        <span className="text-sm text-muted-foreground mr-4">Mood: {entry.input.mood}</span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                     {entry.reflection && entry.reflection.stressLevel > STRESS_THRESHOLD && (
                       <Alert variant="destructive" className="mb-4">
                         <AlertTriangle className="h-4 w-4" />
                         <AlertTitle>High Stress Level Detected</AlertTitle>
                         <AlertDescription>
                           Your reflection indicates a high level of stress. It might be helpful to connect with a professional.
                           <Button asChild variant="link" className="p-0 h-auto ml-1">
                                <Link href="/find-support">Find support near you.</Link>
                           </Button>
                         </AlertDescription>
                       </Alert>
                     )}
                    <Card>
                      <CardHeader>
                        <CardTitle className="font-headline">Your Thoughts</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="whitespace-pre-wrap">{entry.input.journalEntry}</p>
                      </CardContent>
                    </Card>
                    {entry.input.relationshipThoughts && (
                        <Card className="mt-4">
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center"><HeartHandshake className="mr-2" /> Relationship Thoughts</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-wrap">{entry.input.relationshipThoughts}</p>
                            </CardContent>
                        </Card>
                    )}
                    {entry.reflection && (
                       <Card className="mt-4 bg-primary/5">
                        <CardHeader>
                          <CardTitle className="font-headline flex items-center"><Sparkles className="mr-2 text-primary"/> AI Reflection</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-lg italic mb-4 text-card-foreground/80">{entry.reflection.reflection}</p>
                           <p className="text-sm font-medium">Stress Level: {entry.reflection.stressLevel}/100</p>
                          <Progress value={entry.reflection.stressLevel} className="mt-2 h-2" />
                        </CardContent>
                      </Card>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Card className="flex flex-col items-center justify-center text-center p-12 h-full border-dashed">
                <CardTitle className="font-headline text-xl">Your Journal is Empty</CardTitle>
                <CardDescription className="mt-2">Start by writing a new entry to see your reflections here.</CardDescription>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
