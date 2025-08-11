
"use client";
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Smile, Meh, Frown, Sparkles, BookOpen, MessageSquare, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { JournalEntry } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';

const moodOptions = [
  { name: 'Happy', icon: Smile, color: 'text-green-500', hoverColor: 'hover:bg-green-500/10 hover:border-green-500/50', bgColor: 'bg-green-500/10', dialogues: [
      "It's wonderful to see you shining today!",
      "Your happiness is contagious. Keep that glow!",
      "Fantastic! Let's make today even better.",
      "So glad you're feeling great. Your positivity is powerful."
  ]},
  { name: 'Neutral', icon: Meh, color: 'text-yellow-500', hoverColor: 'hover:bg-yellow-500/10 hover:border-yellow-500/50', bgColor: 'bg-yellow-500/10', dialogues: [
      "A calm mind is a great starting point for the day.",
      "Feeling neutral is a chance for quiet reflection.",
      "Thanks for checking in. Every feeling is valid.",
      "It's okay to just be. Let's see what the day holds."
  ]},
  { name: 'Sad', icon: Frown, color: 'text-blue-500', hoverColor: 'hover:bg-blue-500/10 hover:border-blue-500/50', bgColor: 'bg-blue-500/10', dialogues: [
      "It's brave to acknowledge when you're feeling down. We're here for you.",
      "Remember, this feeling is temporary. Be gentle with yourself.",
      "Thank you for sharing. It's okay not to be okay.",
      "Consider a short walk or some quiet music. Small acts of self-care can help."
  ]},
];

const defaultWellnessData = [
  { name: 'Systolic', value: 0, unit: 'mmHg' },
  { name: 'Diastolic', value: 0, unit: 'mmHg' },
  { name: 'Heart Rate', value: 0, unit: 'bpm' },
  { name: 'Oxygen', value: 0, unit: '%' },
  { name: 'Cholesterol', value: 0, unit: 'mg/dL' },
  { name: 'Stress', value: 0, unit: '/100' },
];

const initialReviews = [
  { name: 'Alex', initials: 'A', comment: 'Soul Stretch has been a game-changer for my daily mindfulness. The AI reflections are so insightful!', rating: 5 },
  { name: 'Priya', initials: 'P', comment: 'Love the variety of sessions available. The booking process is seamless.', rating: 4 },
];

// This is a mock function to simulate fetching data from a shared backend.
// In a real application, this would make an API call to your backend or directly to Firestore.
const fetchLatestWellnessData = async () => {
    console.log("Fetching data from external source...");
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real app, this data would come from your shared database (e.g., Firestore)
    // and would be linked to the logged-in user.
    // For this demo, we'll return some realistic sample data.
    const sampleData = {
        bloodPressure: '118/76',
        heartRate: 68,
        oxygenLevel: 99,
        cholesterolLevel: 160,
        stressLevel: 35,
    };
    
    const [systolic, diastolic] = sampleData.bloodPressure.split('/').map(Number);
    return [
      { name: 'Systolic', value: systolic || 0, unit: 'mmHg' },
      { name: 'Diastolic', value: diastolic || 0, unit: 'mmHg' },
      { name: 'Heart Rate', value: sampleData.heartRate, unit: 'bpm' },
      { name: 'Oxygen', value: sampleData.oxygenLevel, unit: '%' },
      { name: 'Cholesterol', value: sampleData.cholesterolLevel, unit: 'mg/dL' },
      { name: 'Stress', value: sampleData.stressLevel, unit: '/100' },
    ];
};


export default function DashboardPage() {
  const [selectedMood, setSelectedMood] = useState<{ name: string; dialogue: string; } | null>(null);
  const [wellnessData, setWellnessData] = useState(defaultWellnessData);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showMoodCard, setShowMoodCard] = useState(true);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);


  useEffect(() => {
    const loadData = async () => {
        setIsLoadingData(true);
        const data = await fetchLatestWellnessData();
        setWellnessData(data);
        setIsLoadingData(false);
    }
    loadData();
  }, []);

  const handleMoodSelect = (moodName: string) => {
    const mood = moodOptions.find(m => m.name === moodName);
    if (!mood) return;

    const dialogue = mood.dialogues[Math.floor(Math.random() * mood.dialogues.length)];
    setSelectedMood({ name: moodName, dialogue });

    setIsAnimating(true);
    setTimeout(() => {
        setShowMoodCard(false);
    }, 300); // Start fade out after pulse
    setTimeout(() => setIsAnimating(false), 800); // Animation duration
  }
  
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.trim() && newRating > 0) {
      setReviews(prev => [{ name: 'You', initials: 'Y', comment: newReview, rating: newRating }, ...prev]);
      setNewReview('');
      setNewRating(0);
    }
  };

  const confirmedMood = moodOptions.find(m => m.name === selectedMood?.name);

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-fade-in">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Welcome to Soul Stretch</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your personal space for reflection and growth.</p>
      </div>
      
      {showMoodCard ? (
          <Card className={cn(
            "shadow-lg transition-all duration-500 ease-out transform",
            isAnimating ? "animate-fade-out-down" : "animate-fade-in"
          )}>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">How are you feeling today?</CardTitle>
              <CardDescription className="text-base">Select a mood to help track your emotional wellness.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center space-x-4">
                {moodOptions.map((mood) => (
                  <Button
                    key={mood.name}
                    variant="outline"
                    className={cn(
                      'flex-col h-32 w-32 rounded-lg transition-all transform hover:-translate-y-1',
                       mood.hoverColor,
                       selectedMood?.name === mood.name && isAnimating ? 'animate-pulse-once' : ''
                    )}
                    onClick={() => handleMoodSelect(mood.name)}
                    disabled={isAnimating}
                  >
                    <mood.icon className={cn('h-16 w-16 mb-2', mood.color)} />
                    <span className="font-body text-xl">{mood.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
      ) : confirmedMood ? (
         <Card className={cn("shadow-lg animate-fade-in", confirmedMood.bgColor)}>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <confirmedMood.icon className={cn("h-12 w-12 mb-4", confirmedMood.color)} />
                <CardTitle className="font-headline text-2xl">Thanks for sharing!</CardTitle>
                <CardDescription className="italic">"{selectedMood?.dialogue}"</CardDescription>
            </CardContent>
        </Card>
      ) : null}


      <div className="grid md:grid-cols-2 gap-8">
        <Card className="shadow-lg transition-transform transform hover:scale-[1.01]">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Today's Wellness Snapshot</CardTitle>
            <CardDescription>A summary of your key health metrics from your latest journal entry.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingData ? (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <p>Loading wellness data...</p>
                </div>
            ) : (
                <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={wellnessData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tick={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                        contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                        }}
                        labelStyle={{ color: 'hsl(var(--foreground))' }}
                        formatter={(value, name, props) => [`${value} ${props.payload.unit}`, props.payload.name]}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {wellnessData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                        ))}
                    </Bar>
                    </BarChart>
                </ResponsiveContainer>
                </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-8 flex flex-col">
            <Card className="flex-1 flex flex-col justify-between shadow-lg transition-transform transform hover:scale-[1.01]">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center"><BookOpen className="mr-2 h-6 w-6"/>Start a Journal Entry</CardTitle>
                    <CardDescription>Capture your thoughts and feelings to understand yourself better.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Journaling is a powerful tool for self-discovery. Track your journey and gain insights over time.</p>
                    <Button asChild className="w-full">
                        <Link href="/journal">Write in Journal</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="flex-1 flex flex-col justify-between shadow-lg transition-transform transform hover:scale-[1.01]">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center"><Sparkles className="mr-2 h-6 w-6"/>AI-Powered Reflections</CardTitle>
                    <CardDescription>Get personalized insights based on your journal entries.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Our AI analyzes your entries to provide gentle reflections, helping you find patterns and clarity.</p>
                     <Button asChild className="w-full" variant="secondary">
                        <Link href="/journal">Explore Reflections</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
      
      <Separator />

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center">
            <MessageSquare className="mr-2 h-6 w-6 text-primary" />
            Community Feedback
          </CardTitle>
          <CardDescription>See what others are saying about their journey.</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 mb-6">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Your Rating:</span>
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            className={cn(
                            'h-6 w-6 cursor-pointer transition-colors',
                            (hoverRating || newRating) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                            )}
                            onClick={() => setNewRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                        />
                        ))}
                    </div>
                </div>
                <Textarea 
                    placeholder="Share your experience or thoughts..."
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                    rows={3}
                />
                <Button type="submit" className="self-end" disabled={!newReview.trim() || newRating === 0}>
                    Post Comment
                </Button>
            </form>
            <div className="space-y-6">
                {reviews.map((review, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <Avatar>
                            <AvatarFallback>{review.initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{review.name}</p>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={cn(
                                            "h-4 w-4",
                                            i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                        )} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mt-1">{review.comment}</p>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

    

    

    

