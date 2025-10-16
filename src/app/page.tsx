import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import nextjsLogo from "@/assets/nextjs.png";
import prismaLogo from "@/assets/prisma.png";
import betterAuthLogo from "@/assets/betterauth.png";
import postgresqlLogo from "@/assets/postgresql.png";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="flex size-20 items-center justify-center rounded-full bg-white">
            <Image
              src={nextjsLogo}
              alt="Next.js logo"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
          <span className="text-muted-foreground text-2xl font-bold">+</span>
          <div className="flex size-20 items-center justify-center rounded-full bg-white">
            <Image
              src={betterAuthLogo}
              alt="Better Auth logo"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
          <span className="text-muted-foreground text-2xl font-bold">+</span>
          <div className="flex size-20 items-center justify-center rounded-full bg-white">
            <Image
              src={prismaLogo}
              alt="Prisma logo"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
          <span className="text-muted-foreground text-2xl font-bold">+</span>
          <div className="flex size-20 items-center justify-center rounded-full bg-white">
            <Image
              src={postgresqlLogo}
              alt="PostgreSQL logo"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
        </div>
        <h1 className="text-3xl font-semibold sm:text-4xl">
          NextJS | Better-Auth | Prisma | PostgreSQL
        </h1>
        <p className="text-muted-foreground mt-3 text-base text-balance sm:text-lg">
          Authentication page built with Next.js, Better Auth, Prisma, and
          PostgreSQL for secure and efficient user login and management.
        </p>
        <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/sign-in">Sign In</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
