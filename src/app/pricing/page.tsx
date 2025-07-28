import { Check, Crown, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Essential',
    price: '$9',
    description: 'For those starting their wellness journey.',
    features: [
      '5 Wellness Sessions/mo',
      'Daily Journaling',
      'Basic AI Reflections',
      'Community Access',
    ],
    icon: Star,
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '$19',
    description: 'For individuals committed to deeper growth.',
    features: [
      '15 Wellness Sessions/mo',
      'Daily Journaling',
      'Advanced AI Reflections',
      'Priority Support',
      'Pod Booking',
    ],
    icon: Zap,
    variant: 'default',
    popular: true,
  },
  {
    name: 'Unlimited',
    price: '$49',
    description: 'For the ultimate wellness experience.',
    features: [
      'Unlimited Wellness Sessions',
      'Daily Journaling',
      'Advanced AI Reflections',
      '24/7 Priority Support',
      'On-demand Pod Booking',
    ],
    icon: Crown,
    variant: 'outline',
  },
];

const featureMatrix = [
    { feature: 'Wellness Sessions/mo', essential: '5', pro: '15', unlimited: 'Unlimited' },
    { feature: 'Journaling', essential: true, pro: true, unlimited: true },
    { feature: 'AI Reflections', essential: 'Basic', pro: 'Advanced', unlimited: 'Advanced' },
    { feature: 'Community Access', essential: true, pro: true, unlimited: true },
    { feature: 'Pod Booking', essential: false, pro: true, unlimited: 'On-demand' },
    { feature: 'Support', essential: 'Standard', pro: 'Priority', unlimited: '24/7 Priority' },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Find Your Plan</h1>
        <p className="text-muted-foreground mt-2 text-lg">Choose the plan that's right for your journey to mindfulness.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn('flex flex-col shadow-lg transition-transform transform hover:scale-105', plan.popular && 'border-primary border-2 ring-4 ring-primary/10')}>
            {plan.popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</div>}
            <CardHeader className="items-center text-center">
              <plan.icon className="h-10 w-10 mb-2 text-primary" />
              <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
              <p className="font-body text-4xl font-bold">{plan.price}<span className="text-lg font-normal text-muted-foreground">/month</span></p>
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
              <Button className="w-full" variant={plan.variant as any}>Choose Plan</Button>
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
