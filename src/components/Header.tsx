
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeartPulse, Menu, User, MapPin, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { LoginDialog } from './LoginDialog';
import { useAuth } from '@/hooks/useAuth';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSubscription } from '@/hooks/useSubscription';


const navLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/sessions', label: 'Sessions' },
  { href: '/journal', label: 'Journal' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/find-support', label: 'Find Support', icon: MapPin },
];

export function Header() {
  const pathname = usePathname();
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  const { hasSubscription } = useSubscription();

  const handleProfileClick = () => {
    if (!user) {
      setIsLoginDialogOpen(true);
    }
  };


  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn('flex items-center space-x-4 lg:space-x-6', className)}>
      {navLinks.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={hasSubscription ? href : '#'}
          aria-disabled={!hasSubscription}
          className={cn(
            'text-sm font-medium transition-all hover:text-primary flex items-center gap-2',
            pathname === href ? 'text-primary' : 'text-muted-foreground',
            !hasSubscription && href !== '/pricing' && 'cursor-not-allowed opacity-50 blur-[1px]'
          )}
          onClick={(e) => {
            if (!hasSubscription && href !== '/pricing') {
              e.preventDefault();
            }
          }}
        >
          {Icon && <Icon className="h-4 w-4" />}
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <HeartPulse className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-xl">Soul Stretch</span>
          </Link>

          <div className="hidden md:flex flex-1 items-center justify-start">
            <NavLinks />
          </div>

          <div className="flex flex-1 items-center justify-end space-x-4">
            {loading ? (
              <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                   <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? 'User'} />
                            <AvatarFallback>{user.displayName?.[0] ?? user.email?.[0] ?? 'U'}</AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName ?? 'Welcome'}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                        {user.email ?? user.phoneNumber}
                        </p>
                    </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut}>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="icon" onClick={handleProfileClick}>
                <User className="h-5 w-5" />
                <span className="sr-only">Profile</span>
              </Button>
            )}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="grid gap-4 py-6">
                  <Link href="/" className="flex items-center space-x-2 mb-4">
                    <HeartPulse className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline text-xl">Soul Stretch</span>
                  </Link>
                  {navLinks.map(({ href, label }) => (
                     <Link
                      key={href}
                      href={hasSubscription ? href : '#'}
                      aria-disabled={!hasSubscription}
                      className={cn(
                        'text-lg font-medium',
                        pathname === href ? 'text-primary' : 'text-muted-foreground',
                         !hasSubscription && href !== '/pricing' && 'cursor-not-allowed opacity-50'
                      )}
                       onClick={(e) => {
                        if (!hasSubscription && href !== '/pricing') {
                          e.preventDefault();
                        }
                      }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <LoginDialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen} />
    </>
  );
}
