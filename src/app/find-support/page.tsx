
'use client';

import { useState } from 'react';
import { MapPin, Search, Phone, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const dummyClinics = [
  {
    id: 1,
    name: 'Mindful Minds Clinic',
    specialty: 'Neuro-Consultant',
    address: '123 Wellness St, Serene City',
    phone: '+91 98765 43210',
    verified: true,
  },
  {
    id: 2,
    name: 'The Therapy Hub',
    specialty: 'Counseling Center',
    address: '456 Peace Ave, Tranquil Town',
    phone: '+91 98765 43211',
    verified: true,
  },
  {
    id: 3,
    name: 'Brain & Spine Institute',
    specialty: 'Neurology',
    address: '789 Harmony Ln, Calmville',
    phone: '+91 98765 43212',
    verified: false,
  },
    {
    id: 4,
    name: 'Compassionate Care',
    specialty: 'Therapy & Psychiatry',
    address: '101 Empathy Rd, Kindburg',
    phone: '+91 98765 43213',
    verified: true,
  },
];

export default function FindSupportPage() {
  const [searchQuery, setSearchQuery] = useState('Mumbai');
  const [mapQuery, setMapQuery] = useState('Mumbai');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<typeof dummyClinics>([]);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const handleSearch = () => {
    setIsLoading(true);
    setMapQuery(searchQuery);
    // Simulate API call
    setTimeout(() => {
      setResults(dummyClinics);
      setIsLoading(false);
    }, 1500);
  };
  
  // Initial search on load
  useState(() => {
    handleSearch();
  });


  return (
    <div className="container mx-auto p-4 md:p-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Find Nearby Support</h1>
        <p className="text-muted-foreground mt-2 text-lg">Locate verified neuro-consultants and therapy centers near you.</p>
      </div>
      
      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-8 h-[600px] bg-muted rounded-lg flex flex-col">
            <div className="p-4 bg-card rounded-t-lg border-b flex items-center gap-2">
                <Input 
                    placeholder="Enter your city or area..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button onClick={handleSearch} disabled={isLoading}>
                    <Search className="mr-2" />
                    {isLoading ? 'Searching...' : 'Search'}
                </Button>
            </div>
             <div className="flex-grow relative bg-muted rounded-b-lg">
                {apiKey ? (
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    className="rounded-b-lg"
                    src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(`${mapQuery} India`)}`}
                  ></iframe>
                ) : (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-b-lg">
                      <Card className="bg-background/80 backdrop-blur-sm">
                          <CardContent className="p-6 text-center">
                            <MapPin className="h-12 w-12 text-primary mx-auto mb-2"/>
                            <p className="font-semibold">Map functionality is disabled.</p>
                            <p className="text-sm text-muted-foreground">Please provide a Google Maps API key in your .env file to enable this feature.</p>
                          </CardContent>
                      </Card>
                  </div>
                )}
            </div>
        </div>

        <div className="md:col-span-4">
          <Card className="max-h-[600px] overflow-y-auto">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Search Results</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                         <div key={i} className="p-4 border rounded-lg animate-pulse">
                            <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                            <div className="h-3 bg-muted rounded w-1/2 mb-2"></div>
                             <div className="h-3 bg-muted rounded w-1/4"></div>
                        </div>
                    ))}
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-4">
                  {results.map((clinic) => (
                    <Card key={clinic.id} className="p-4 shadow-sm hover:shadow-md transition-shadow">
                       <div className="flex justify-between items-start">
                         <h3 className="font-bold text-lg">{clinic.name}</h3>
                         {clinic.verified && <Badge variant="default"><ShieldCheck className="mr-1 h-3 w-3" />Verified</Badge>}
                       </div>
                      <p className="text-sm text-primary font-semibold">{clinic.specialty}</p>
                      <p className="text-sm text-muted-foreground mt-2">{clinic.address}</p>
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-sm font-mono">{clinic.phone}</span>
                        <Button variant="outline" size="sm"><Phone className="mr-2 h-4 w-4" />Contact</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <p>No results found for "{searchQuery}".</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
