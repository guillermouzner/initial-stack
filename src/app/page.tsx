import {ModeToggle} from "@/components/mode-toggle";
import {Button} from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex h-screen flex-row items-center justify-center gap-4 border border-dashed">
      <ModeToggle />
      <Button>👋</Button>
    </main>
  );
}
