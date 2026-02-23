import { IdeaTable } from '@/components/progress-console/idea-table';
import { getIdeas } from '@/lib/firebase/firestore';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const ideas = await getIdeas();

  return (
    <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">
          Progress Console
        </h1>
        <p className="text-muted-foreground mt-2">
          Track and manage all captured ideas from triage to completion.
        </p>
      </header>
      <IdeaTable ideas={ideas} />
    </div>
  );
}
