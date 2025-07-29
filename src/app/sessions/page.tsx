
'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Wind, Zap, Bot, Scan, Glasses, CreditCard, Radio } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const sessions = [
  {
    title: 'Morning Mindfulness Meditation',
    description: 'Start your day with a clear mind and calm spirit. This guided session focuses on breathing techniques and awareness.',
    location: 'Tranquility Pod A',
    time: '8:00 AM - 8:45 AM',
    tags: ['Meditation', 'Beginner'],
    image: 'https://placehold.co/600x400',
    hint: 'yoga meditation'
  },
  {
    title: 'Restorative Yoga Flow',
    description: 'A gentle, slow-paced yoga session designed to release tension, improve flexibility, and calm the nervous system.',
    location: 'Serenity Pod C',
    time: '12:30 PM - 1:30 PM',
    tags: ['Yoga', 'Relaxation'],
    image: 'https://placehold.co/600x400',
    hint: 'yoga mat'
  },
  {
    title: 'Sound Bath Healing',
    description: 'Immerse yourself in the healing frequencies of crystal bowls and chimes to reduce stress and balance your energy.',
    location: 'Harmony Pod B',
    time: '6:00 PM - 7:00 PM',
    tags: ['Sound Healing', 'All Levels'],
    image: 'https://placehold.co/600x400',
    hint: 'sound bath'
  },
  {
    title: 'Vinyasa Power Hour',
    description: 'An energetic yoga class that synchronizes movement with breath. Build strength, flexibility, and focus.',
    location: 'Serenity Pod C',
    time: '7:00 PM - 8:00 PM',
    tags: ['Yoga', 'Intermediate'],
    image: 'https://placehold.co/600x400',
    hint: 'energetic yoga'
  },
  {
    title: 'Holistic Wellness Fusion',
    description: 'A cutting-edge session integrating VR nature therapy, AI-driven CBT coaching, and posture correction. The session dynamically adapts to your mood and stress levels, measured by a biometric scanner (HRV, stress, oxygen), while blending Vinyasa yoga, meditation, and a sound bath for a truly personalized and harmonizing experience.',
    location: 'Zenith Pod D',
    time: '3:00 PM - 4:30 PM',
    tags: ['Yoga', 'Meditation', 'Sound Healing', 'Advanced', 'VR', 'AI Coaching', 'Biometrics'],
    image: 'https://placehold.co/600x400',
    hint: 'holistic wellness'
  },
];

const icons = {
  'VR': <Glasses className="h-4 w-4 mr-2" />,
  'AI Coaching': <Bot className="h-4 w-4 mr-2" />,
  'Biometrics': <Scan className="h-4 w-4 mr-2" />,
}

export default function SessionsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Wellness Sessions</h1>
        <p className="text-muted-foreground mt-2 text-lg">Find your moment of peace in our nearby pods.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {sessions.map((session, index) => (
          <Card key={index} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300
           lg:[&:nth-child(5)]:col-start-2">
            <div className="relative h-48 w-full">
              <Image src={session.image} alt={session.title} layout="fill" objectFit="cover" data-ai-hint={session.hint}/>
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{session.title}</CardTitle>
              <div className="flex flex-wrap gap-2 pt-2">
                {session.tags.map(tag => (
                  <Badge key={tag} variant={Object.keys(icons).includes(tag) ? "default" : "secondary"} className="flex items-center">
                    {icons[tag as keyof typeof icons]}
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{session.description}</p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  <span>{session.location}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-primary" />
                  <span>{session.time}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              {session.title === 'Holistic Wellness Fusion' ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full">
                      <Wind className="mr-2 h-4 w-4" /> Book Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline text-2xl">Confirm Your Booking</DialogTitle>
                      <DialogDescription>
                        Complete your booking for the Holistic Wellness Fusion session.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <div className="text-center mb-6">
                        <p className="text-lg text-muted-foreground">Price</p>
                        <p className="text-3xl font-bold font-headline">₹600 – ₹800/hr</p>
                      </div>
                      <RadioGroup defaultValue="card">
                        <label className="font-body text-base">Payment Method</label>
                        <div className="space-y-2 mt-2">
                          <div className="flex items-center space-x-2">
                             <RadioGroupItem value="card" id="card" />
                            <label htmlFor="card" className="flex items-center cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"><CreditCard className="mr-2 h-5 w-5"/>Credit/Debit Card</label>
                          </div>
                          <div className="flex items-center space-x-2">
                             <RadioGroupItem value="upi" id="upi" />
                             <label htmlFor="upi" className="flex items-center cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                <svg className="mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 14h14"/><path d="M12 11v8"/><path d="M17.5 11h-11A1.5 1.5 0 0 1 5 9.5V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5a1.5 1.5 0 0 1-1.5 1.5Z"/><path d="M8 5V3"/></svg>
                                UPI
                             </label>
                          </div>
                           <div className="flex items-center space-x-2">
                             <RadioGroupItem value="netbanking" id="netbanking" />
                            <label htmlFor="netbanking" className="flex items-center cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                <svg className="mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h16v10H4z"/><path d="m22 10-10-6-10 6"/><path d="M8 14v2"/><path d="M12 14v2"/><path d="M16 14v2"/></svg>
                                Net Banking
                            </label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="w-full">Confirm Booking</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : (
                <Button className="w-full">
                  <Wind className="mr-2 h-4 w-4" /> Book Now
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
