"use client";

import { useId } from "react";

import { useTranslations } from "next-intl";

import { Link, Typography } from "@eis/dds-ui";

import { contactRequestFields } from "../lib/contact-request";
import { blockContactFormFormViewStyles as styles } from "./block-contact-form-form.view.styles";

import type { RefObject } from "react";
import type { ContactRequestErrors, ContactRequestField } from "../lib/contact-request";

const fieldLabels = {
  name: "name",
  email: "email",
  phone: "phone",
  company_name: "companyName",
  message: "message",
  consent: "consent",
} as const satisfies Record<ContactRequestField, string>;

type BlockContactFormErrorSummaryViewProps = {
  errors: ContactRequestErrors;
  count: number;
  summaryRef: RefObject<HTMLDivElement | null>;
  fieldId: (field: ContactRequestField) => string;
  onFieldPress: (field: ContactRequestField) => void;
};

export const BlockContactFormErrorSummaryView = ({
  errors,
  count,
  summaryRef,
  fieldId,
  onFieldPress,
}: BlockContactFormErrorSummaryViewProps) => {
  const t = useTranslations("pageBuilder.blockContactForm");
  const headingId = useId();

  return (
    <div
      ref={summaryRef}
      role="group"
      tabIndex={-1}
      aria-labelledby={headingId}
      className={styles.summary}
      data-testid="contact-form-error-summary"
    >
      <Typography.Text id={headingId} size="base" weight="bold" color="main">
        {t("errorCount", { count })}
      </Typography.Text>
      <ul className={styles.summaryList}>
        {contactRequestFields.map((field) => {
          const error = errors[field];

          return (
            error !== undefined && (
              <li key={field}>
                <Link size="sm" href={`#${fieldId(field)}`} onPress={() => onFieldPress(field)}>
                  {`${t(fieldLabels[field]).replace(/\.$/, "")}: ${t(`errors.${error}`)}`}
                </Link>
              </li>
            )
          );
        })}
      </ul>
    </div>
  );
};
