import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <div className="text-center space-y-6 max-w-2xl px-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900">
          CRM Kanban <br /> Multi-Attendance & AI
        </h1>
        <p className="text-xl text-slate-600">
          Manage your deals, contacts, and multi-channel communications in one synchronized workspace.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/login">
            <Button size="lg" className="w-[150px]">
              Login
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button size="lg" variant="outline" className="w-[150px]">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
