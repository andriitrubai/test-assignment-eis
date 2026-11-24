import Link from "next/link";

import type { PropsWithChildren } from "react";

export const PublicLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <header>
        <nav aria-label="test">
          <Link href="/">test</Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
};
