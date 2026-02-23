import { GatorLogo } from '../gator-logo';
import { IdeaModal } from '../ideation/idea-modal';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <GatorLogo className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold tracking-tight">
            Gator Glide
          </span>
        </a>
        <IdeaModal />
      </div>
    </header>
  );
}
