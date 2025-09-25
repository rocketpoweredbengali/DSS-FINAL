import { assets } from '@/lib/assets';
import { Dashboard } from '@/app/components/dashboard/dashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8" style={{backgroundImage: 'url(https://raw.githubusercontent.com/google-gemini/studio-bot-next-code-contest-2024/main/vanbandhu/asset_tracker/solution/public/forest-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundAttachment: 'fixed'}}>
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
            Asset Insights
          </h1>
          <p className="text-muted-foreground mt-2">
            A Decision Support System for asset management and analysis.
          </p>
        </header>
        <Dashboard assets={assets} />
      </div>
    </main>
  );
}
