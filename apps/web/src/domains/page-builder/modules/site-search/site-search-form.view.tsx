"use client";

import { useRef, useState } from "react";
import { Input } from "@eis/dds-ui";
import { useLocale } from "next-intl";

import { getPathname, siteSearchPaths } from "@/infra/routing";

type SiteSearchFormViewProps = {
  labelId: string;
  submitLabel: string;
  clearLabel: string;
  defaultValue?: string;
  className?: string;
  testId?: string;
};

export const SiteSearchFormView = ({
  labelId,
  submitLabel,
  clearLabel,
  defaultValue,
  className,
  testId,
}: SiteSearchFormViewProps) => {
  const locale = useLocale();
  const form = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState(defaultValue ?? "");
  const empty = value.trim() === "";

  return (
    <form
      ref={form}
      role="search"
      aria-labelledby={labelId}
      method="get"
      action={getPathname({ href: siteSearchPaths[locale], locale })}
      className={className}
      data-testid={testId}
      onSubmit={(event) => {
        if (empty) event.preventDefault();
      }}
    >
      <Input.Search
        aria-labelledby={labelId}
        name="q"
        value={value}
        onChange={setValue}
        submitDisabled={empty}
        onSubmit={() => {
          if (!empty) form.current?.requestSubmit();
        }}
        submitLabel={submitLabel}
        clearLabel={clearLabel}
      />
    </form>
  );
};
