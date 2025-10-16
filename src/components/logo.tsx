import Link from "next/link";
import Image from "next/image";

import nextjsLogo from "@/assets/nextjs.png";
import prismaLogo from "@/assets/prisma.png";
import betterAuthLogo from "@/assets/betterauth.png";
import postgresqlLogo from "@/assets/postgresql.png";

export const Logo = () => {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-2 p-2 font-semibold dark:bg-white/50"
    >
      <Image
        src={nextjsLogo}
        alt="Next.js logo"
        width={32}
        height={32}
        className="object-contain"
      />
      <Image
        src={prismaLogo}
        alt="Next.js logo"
        width={32}
        height={32}
        className="object-contain"
      />
      <Image
        src={betterAuthLogo}
        alt="Next.js logo"
        width={32}
        height={32}
        className="object-contain"
      />
      <Image
        src={postgresqlLogo}
        alt="Next.js logo"
        width={32}
        height={32}
        className="object-contain"
      />
    </Link>
  );
};
