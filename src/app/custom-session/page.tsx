
'use client';

import { useState } from 'react';
import { PersonStanding, Mic, Music, Bot, Scan, Move, Sparkles, Check, IndianRupee, Glasses } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { ServiceAddon } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';

const serviceAddons: ServiceAddon[] = [
    { id: 'yoga', name: 'Yoga', price: 249, icon: PersonStanding, description: 'Guided yoga flow to improve flexibility and strength.' },
    { id: 'meditation', name: 'Meditation', price: 149, icon: Mic, description: 'Mindfulness meditation to calm your mind and spirit.' },
    { id: 'sound-healing', name: 'Sound Healing', price: 199, icon: Music, description: 'Immersive sound bath with crystal bowls and chimes.' },
    { id: 'biometric-feedback', name: 'Biometric Feedback', price: 99, icon: Scan, description: 'Track your heart rate, stress, and oxygen levels.' },
    { id: 'ai-cbt-coaching', name: 'AI CBT Coaching', price: 179, icon: Bot, description: 'AI-driven cognitive behavioral therapy coaching.' },
    { id: 'posture-correction', name: 'Posture Correction', price: 119, icon: Move, description: 'Visual cues and sensor-based posture analysis.' },
    { id: 'vr-therapy', name: 'VR Nature Therapy', price: 299, icon: Glasses, description: 'Escape to calming virtual environments like beaches or forests.' },
];

const GST_RATE = 0.18;

export default function CustomSessionPage() {
  const { toast } = useToast();
  const [selectedServices, setSelectedServices] = useState<ServiceAddon[]>([]);

  const handleToggleService = (service: ServiceAddon) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const calculateTotals = () => {
    const subtotal = selectedServices.reduce((acc, s) => acc + s.price, 0);
    const gst = subtotal * GST_RATE;
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  const { subtotal, gst, total } = calculateTotals();

  const handleConfirmCustomBooking = () => {
    toast({
        title: 'Booking Confirmed!',
        description: 'Your custom session has been booked. This is a demo and no payment was processed.',
    });
  }

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Build Your Own Session</h1>
        <p className="text-muted-foreground mt-2 text-lg">Mix and match services to create your perfect wellness experience.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceAddons.map((service) => (
              <Card
                key={service.id}
                className={cn(
                  'cursor-pointer flex flex-col transition-all duration-300',
                  selectedServices.some((s) => s.id === service.id)
                    ? 'ring-2 ring-primary shadow-lg'
                    : 'shadow-md hover:shadow-xl'
                )}
                onClick={() => handleToggleService(service)}
              >
                <CardHeader className="flex-row items-center justify-between pb-2">
                  <CardTitle className="font-headline text-xl">{service.name}</CardTitle>
                  <service.icon className="h-6 w-6 text-muted-foreground" />
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                  <div className="font-bold text-lg flex items-center">
                    <IndianRupee className="h-4 w-4 mr-1" />{service.price}
                  </div>
                  <div className={cn(
                    'flex items-center text-sm font-medium rounded-full px-3 py-1',
                    selectedServices.some(s => s.id === service.id) ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                  )}>
                    {selectedServices.some(s => s.id === service.id) ? (
                        <>
                            <Check className="h-4 w-4 mr-1" />
                            Selected
                        </>
                    ) : (
                        'Add'
                    )}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <Card className="sticky top-24 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Session Summary</CardTitle>
              <CardDescription>Your custom wellness package.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedServices.length > 0 ? (
                <>
                  <ul className="space-y-2">
                    {selectedServices.map((service) => (
                      <li key={service.id} className="flex justify-between items-center text-sm">
                        <span>{service.name}</span>
                        <span className="font-mono flex items-center"><IndianRupee className="h-3 w-3 mr-1" />{service.price.toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <div className="space-y-2 text-sm">
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-mono flex items-center"><IndianRupee className="h-3 w-3 mr-1" />{subtotal.toFixed(2)}</span>
                     </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">GST (18%)</span>
                        <span className="font-mono flex items-center"><IndianRupee className="h-3 w-3 mr-1" />{gst.toFixed(2)}</span>
                      </div>
                  </div>
                  <Separator />
                   <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="font-mono flex items-center"><IndianRupee className="h-4 w-4 mr-1" />{total.toFixed(2)}</span>
                    </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground py-8">Select services to see your summary.</div>
              )}
            </CardContent>
            <CardFooter>
              <Dialog>
                <DialogTrigger asChild>
                    <Button className="w-full" disabled={selectedServices.length === 0}>
                        <Sparkles className="mr-2" />
                        Proceed
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="font-headline text-2xl">Confirm Your Custom Session</DialogTitle>
                        <DialogDescription>Review your selections before confirming. Payment will be handled by a third-party provider.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <ul className="space-y-2">
                        {selectedServices.map((service) => (
                          <li key={service.id} className="flex justify-between items-center">
                            <span>{service.name}</span>
                            <span className="font-mono flex items-center"><IndianRupee className="h-4 w-4 mr-1" />{service.price.toFixed(2)}</span>
                          </li>
                        ))}
                        </ul>
                        <Separator className="my-4" />
                        <div className="space-y-2">
                             <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span className="font-mono flex items-center"><IndianRupee className="h-4 w-4 mr-1" />{subtotal.toFixed(2)}</span>
                             </div>
                              <div className="flex justify-between text-muted-foreground">
                                <span>GST (18%)</span>
                                <span className="font-mono flex items-center"><IndianRupee className="h-4 w-4 mr-1" />{gst.toFixed(2)}</span>
                              </div>
                               <div className="flex justify-between font-bold text-xl">
                                <span>Total</span>
                                <span className="font-mono flex items-center"><IndianRupee className="h-5 w-5 mr-1" />{total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleConfirmCustomBooking} className="w-full">
                            Confirm & Pay
                        </Button>
                    </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

