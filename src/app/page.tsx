import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Claw Machine Teleop</h1>
        <p className="text-muted-foreground mt-2">
          Choose your role to get started
        </p>
      </div>
      <div className="flex gap-4">
        <Link href="/robot">
          <Button size="lg">Robot</Button>
        </Link>
        <Link href="/teleoperator">
          <Button variant="outline" size="lg">
            Teleoperator
          </Button>
        </Link>
      </div>
    </main>
  );
}
