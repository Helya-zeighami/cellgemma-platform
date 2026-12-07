"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="grid min-h-[60vh] place-items-center"><div className="max-w-md text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-red-600"><AlertTriangle size={20} /></span><h1 className="mt-4 text-xl font-semibold text-slate-950">This page could not be displayed</h1><p className="mt-2 text-sm leading-6 text-slate-500">The frontend encountered an unexpected error. No experiment or scientific data was changed.</p><Button className="mt-5" onClick={reset}>Try again</Button></div></div>;
}
