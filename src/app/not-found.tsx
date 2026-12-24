import { RetroTvError } from '@/components/ui/404-error-page';

export default function NotFound() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <RetroTvError />
      </div>
    </main>
  );
}
