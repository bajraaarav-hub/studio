
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Wind, Bot, Scan, Glasses, IndianRupee, Sparkles, Sprout, HandHeart, Waves } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const sessions = [
  {
    title: 'Morning Mindfulness Meditation',
    description: 'Start your day with a clear mind and calm spirit. This guided session focuses on breathing techniques and awareness.',
    location: 'Tranquility Pod A',
    time: '8:00 AM - 8:45 AM',
    tags: ['Meditation', 'Beginner'],
    image: 'https://placehold.co/600x400.png',
    hint: 'yoga meditation',
    price: 149,
    icon: Sprout
  },
  {
    title: 'Restorative Yoga Flow',
    description: 'A gentle, slow-paced yoga session designed to release tension, improve flexibility, and calm the nervous system.',
    location: 'Serenity Pod C',
    time: '12:30 PM - 1:30 PM',
    tags: ['Yoga', 'Relaxation'],
    image: 'https://placehold.co/600x400.png',
    hint: 'yoga mat',
    price: 219,
    icon: HandHeart
  },
  {
    title: 'Sound Bath Healing',
    description: 'Immerse yourself in the healing frequencies of crystal bowls and chimes to reduce stress and balance your energy.',
    location: 'Harmony Pod B',
    time: '6:00 PM - 7:00 PM',
    tags: ['Sound Healing', 'All Levels'],
    image: 'https://placehold.co/600x400.png',
    hint: 'sound bath',
    price: 199,
    icon: Waves
  },
  {
    title: 'Vinyasa Power Hour',
    description: 'An energetic yoga class that synchronizes movement with breath. Build strength, flexibility, and focus.',
    location: 'Serenity Pod C',
    time: '7:00 PM - 8:00 PM',
    tags: ['Yoga', 'Intermediate'],
    image: 'https://placehold.co/600x400.png',
    hint: 'energetic yoga',
    price: 239,
    icon: Wind
  },
  {
    title: 'Holistic Wellness Fusion',
    description: 'A cutting-edge session integrating VR nature therapy, AI-driven CBT coaching, and posture correction. The session dynamically adapts to your mood and stress levels, measured by a biometric scanner (HRV, stress, oxygen), while blending Vinyasa yoga, meditation, and a sound bath for a truly personalized and harmonizing experience.',
    location: 'Zenith Pod D',
    time: '3:00 PM - 4:30 PM',
    tags: ['Yoga', 'Meditation', 'Sound Healing', 'Advanced', 'VR', 'AI Coaching', 'Biometrics'],
    image: 'https://placehold.co/600x400.png',
    hint: 'holistic wellness',
    price: 799,
    icon: Sparkles
  },
];

const icons: { [key: string]: React.ReactElement } = {
  'VR': <Glasses className="h-4 w-4 mr-2" />,
  'AI Coaching': <Bot className="h-4 w-4 mr-2" />,
  'Biometrics': <Scan className="h-4 w-4 mr-2" />,
}

export default function SessionsPage() {
  const { toast } = useToast();
  const [selectedSession, setSelectedSession] = useState<(typeof sessions)[0] | null>(null);

  const handleBookNowClick = (session: (typeof sessions)[0]) => {
    setSelectedSession(session);
  };

  const handleConfirmBooking = () => {
    toast({
        title: 'Booking Confirmed!',
        description: 'Your session has been booked. This is a demo and no payment was processed.',
    });
    setSelectedSession(null); // Close the dialog
  }
  
  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Wellness Sessions</h1>
        <p className="text-muted-foreground mt-2 text-lg">Find your moment of peace in our nearby pods.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {sessions.map((session, index) => (
          <Card key={index} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-sm
           lg:[&:nth-child(5)]:col-span-1 lg:[&:nth-child(5)]:col-start-2 lg:[&:nth-child(5)]:max-w-md">
            <div className="relative h-48 w-full">
              <Image src={`${session.image.replace('.png', '')}.png`} alt={session.title} fill style={{objectFit: 'cover'}} data-ai-hint={session.hint}/>
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center"><session.icon className="mr-2 h-6 w-6 text-primary" />{session.title}</CardTitle>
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
                 <div className="flex items-center pt-2">
                  <IndianRupee className="h-5 w-5 mr-1 text-primary" />
                  <span className="text-xl font-bold">{session.price}</span>
                  <span className="text-muted-foreground ml-1">/session</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
                <Dialog open={selectedSession?.title === session.title} onOpenChange={(isOpen) => !isOpen && setSelectedSession(null)}>
                  <DialogTrigger asChild>
                    <Button className="w-full" onClick={() => handleBookNowClick(session)}>
                      <Wind className="mr-2 h-4 w-4" /> Book Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline text-2xl">Confirm Your Booking</DialogTitle>
                      <DialogDescription>
                        Review your session details before confirming.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                      <div className="space-y-2">
                        <h3 className="font-headline text-lg">{selectedSession?.title}</h3>
                        <div className="flex items-center text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span>{selectedSession?.location}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{selectedSession?.time}</span>
                        </div>
                      </div>
                       <div className="border-t my-4"></div>
                        {selectedSession?.title === 'Holistic Wellness Fusion' ? (
                        <div>
                            <div className="flex justify-between items-center mb-4">
                               <span className="text-lg font-bold">Price</span>
                               <span className="text-lg font-bold">₹799</span>
                            </div>
                            <RadioGroup defaultValue="upi">
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="upi" id="upi" />
                                <Label htmlFor="upi">UPI</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="card" id="card" />
                                <Label htmlFor="card">Card</Label>
                              </div>
                               <div className="flex items-center space-x-2">
                                <RadioGroupItem value="netbanking" id="netbanking" />
                                <Label htmlFor="netbanking">Net Banking</Label>
                              </div>
                            </RadioGroup>
                        </div>
                        ) : (
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Price</span>
                            <div className="flex items-center font-bold text-xl">
                                <IndianRupee className="h-5 w-5 mr-1" />
                                <span>{selectedSession?.price.toFixed(2)}</span>
                            </div>
                          </div>
                        )}
                    </div>
                    <DialogFooter>
                      <Button onClick={handleConfirmBooking} className="w-full">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Confirm & Pay
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <Separator className="my-16" />

      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-headline tracking-tight">Can't Find Your Perfect Fit?</h2>
        <p className="text-muted-foreground mt-2 text-lg max-w-2xl mx-auto">Design your own personalized wellness experience by mixing and matching our available services.</p>
        <Button asChild size="lg" className="mt-6">
            <Link href="/custom-session">
                <Sparkles className="mr-2" />
                Build Your Own Session
            </Link>
        </Button>
      </div>
    </div>
  );
}
