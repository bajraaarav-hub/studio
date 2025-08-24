
'use client';

import { useState } from 'react';
import { Check, Crown, Star, Zap, IndianRupee, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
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
import { cn } from '@/lib/utils';
import { useSubscription } from '@/hooks/useSubscription';

const plans = [
  {
    name: 'Essential',
    price: '499',
    description: 'Perfect for getting started with core wellness sessions like Yoga and Meditation.',
    features: [
      '5 Wellness Sessions/mo (Yoga & Meditation)',
      'Daily Journaling & AI Reflection',
      'Access to Meditation & Yoga Sessions',
      'Community Access',
    ],
    icon: Star,
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '999',
    description: 'For those committed to a deeper practice with access to all our standard sessions.',
    features: [
      '15 Wellness Sessions/mo',
      'Advanced AI Insights & Coaching',
      'Access to All Standard Session Types (Yoga, Meditation, Sound Healing)',
      'Priority Support & Pod Booking',
    ],
    icon: Zap,
    variant: 'default',
    popular: true,
  },
  {
    name: 'Unlimited',
    price: '2499',
    description: 'The ultimate, all-access experience including premium and custom-built sessions.',
    features: [
      'Unlimited Wellness Sessions',
      'Personalized AI Coaching & VR Therapy',
      'On-demand Pod Booking',
      'Access to All Premium & Custom Sessions',
      '24/7 Priority Support',
    ],
    icon: Crown,
    variant: 'outline',
  },
];

const featureMatrix = [
    { feature: 'Wellness Sessions/mo', essential: '5', pro: '15', unlimited: 'Unlimited' },
    { feature: 'Journaling', essential: true, pro: true, unlimited: true },
    { feature: 'AI Reflections', essential: 'Basic', pro: 'Advanced', unlimited: 'Personalized Coaching' },
    { feature: 'Session Access', essential: 'Yoga & Meditation', pro: 'All Standard Types', unlimited: 'All Premium & Custom' },
    { feature: 'Pod Booking', essential: false, pro: true, unlimited: 'On-demand' },
    { feature: 'Support', essential: 'Standard', pro: 'Priority', unlimited: '24/7 Priority' },
];

export default function HomePage() {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<(typeof plans)[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { setHasSubscription } = useSubscription();

  const handleChoosePlanClick = (plan: (typeof plans)[0]) => {
    setSelectedPlan(plan);
    setIsDialogOpen(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedPlan) return;
    
    // This is where we "unlock" the app
    localStorage.setItem('hasSubscription', 'true');
    setHasSubscription(true);

    toast({
        title: 'Subscription Confirmed!',
        description: `You have successfully subscribed to the ${selectedPlan.name} plan. This is a demo.`,
    });
    setIsDialogOpen(false); // Close the dialog
  }

  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Find Your Plan</h1>
        <p className="text-muted-foreground mt-2 text-lg">Choose the plan that's right for your journey to mindfulness.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {plans.map((plan) => (
          <Card 
            key={plan.name} 
            className={cn(
                'flex flex-col shadow-lg transition-transform transform hover:scale-105 cursor-pointer', 
                plan.popular && !selectedPlan && 'border-primary border-2 ring-4 ring-primary/10',
                selectedPlan?.name === plan.name && 'border-primary border-2 ring-4 ring-primary/20'
            )}
            onClick={() => setSelectedPlan(plan)}
           >
            {plan.popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</div>}
            <CardHeader className="items-center text-center">
              <plan.icon className="h-10 w-10 mb-2 text-primary" />
              <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
              <div className="font-body text-4xl font-bold flex items-center">
                <IndianRupee className="h-7 w-7" />{plan.price}
                <span className="text-lg font-normal text-muted-foreground">/month</span>
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <Check className="h-5 w-5 mr-2 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Dialog open={isDialogOpen && selectedPlan?.name === plan.name} onOpenChange={(isOpen) => {if (!isOpen) setIsDialogOpen(false)}}>
                <DialogTrigger asChild>
                    <Button className="w-full" variant={plan.name === 'Pro' ? 'default' : 'outline'} onClick={() => handleChoosePlanClick(plan)}>
                        Choose Plan
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="font-headline text-2xl">Confirm Your Subscription</DialogTitle>
                        <DialogDescription>Review your plan details before confirming.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <div className="flex justify-between items-center bg-muted/50 p-4 rounded-lg">
                           <div>
                             <h3 className="font-headline text-lg">{selectedPlan?.name} Plan</h3>
                             <p className="text-muted-foreground text-sm">{selectedPlan?.description}</p>
                           </div>
                            <div className="font-body text-2xl font-bold flex items-center">
                                <IndianRupee className="h-5 w-5 mr-1" />{selectedPlan?.price}
                                <span className="text-sm font-normal text-muted-foreground">/mo</span>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleConfirmBooking} className="w-full">
                            <Sparkles className="mr-2" />
                            Confirm & Subscribe
                        </Button>
                    </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-3xl font-headline text-center mb-8">Feature Comparison</h2>
        <Card className="shadow-lg">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[300px] font-headline text-lg">Features</TableHead>
                        {plans.map(p => <TableHead key={p.name} className="text-center font-headline text-lg">{p.name}</TableHead>)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {featureMatrix.map(item => (
                        <TableRow key={item.feature}>
                            <TableCell className="font-medium">{item.feature}</TableCell>
                            {['essential', 'pro', 'unlimited'].map(planType => (
                                <TableCell key={planType} className="text-center">
                                    {typeof item[planType as keyof typeof item] === 'boolean' ? 
                                        (item[planType as keyof typeof item] ? <Check className="h-5 w-5 mx-auto text-green-500" /> : <span className="text-muted-foreground">-</span>)
                                        : <span className="text-foreground">{item[planType as keyof typeof item]}</span>
                                    }
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
      </div>
    </div>
  );
}
