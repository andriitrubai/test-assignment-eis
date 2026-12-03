"use client";

import { useId } from "react";

import { useTranslations } from "next-intl";

import { Icon } from "@eis/dds-assets";
import { Button, Checkbox, Input, Link, Textarea, Typography } from "@eis/dds-ui";

import { contactFormTrapField, useContactFormViewModel } from "../view-models/use-contact-form.vm";
import { useContactFormTurnstile } from "../view-models/use-contact-form-turnstile.vm";
import { BlockContactFormErrorSummaryView } from "./block-contact-form-error-summary.view";
import { blockContactFormFormViewStyles as styles } from "./block-contact-form-form.view.styles";

import type { ContactRequestField } from "../lib/contact-request";

type BlockContactFormFormViewProps = {
  turnstileSiteKey?: string;
};

export const BlockContactFormFormView = ({ turnstileSiteKey }: BlockContactFormFormViewProps) => {
  const t = useTranslations("pageBuilder.blockContactForm");
  const { containerRef, turnstile } = useContactFormTurnstile(turnstileSiteKey);
  const { errors, errorCount, attempt, status, formRef, summaryRef, clearError, focusErrorField, submit } =
    useContactFormViewModel(turnstile);
  const idPrefix = useId();
  const fieldId = (name: ContactRequestField) => `${idPrefix}-${name}`;
  const summaryCount = Object.keys(errors).length;

  const field = (name: ContactRequestField) => {
    const error = errors[name];

    return {
      id: fieldId(name),
      name,
      isRequired: true,
      validationBehavior: "aria" as const,
      isInvalid: error !== undefined,
      errorMessage: error === undefined ? undefined : t(`errors.${error}`),
      onChange: () => clearError(name),
    };
  };

  return (
    <form ref={formRef} className={styles.form} noValidate onSubmit={submit} data-testid="contact-form">
      {status === "invalid" && summaryCount > 0 && (
        <BlockContactFormErrorSummaryView
          errors={errors}
          count={summaryCount}
          summaryRef={summaryRef}
          fieldId={fieldId}
          onFieldPress={focusErrorField}
        />
      )}
      <div className={styles.fields}>
        <Typography.Text size="sm" color="muted" data-testid="contact-form-required-hint">
          {t("requiredHint")}
        </Typography.Text>
        <Input.Root {...field("name")} autoComplete="name" label={t("name")} placeholder={t("name")} />
        <Input.Root {...field("email")} type="email" autoComplete="email" label={t("email")} placeholder={t("email")} />
        <Input.Root {...field("phone")} type="tel" autoComplete="tel" label={t("phone")} placeholder={t("phone")} />
        <Input.Root
          {...field("company_name")}
          autoComplete="organization"
          label={t("companyName")}
          placeholder={t("companyName")}
        />
        <Textarea {...field("message")} label={t("message")} placeholder={t("message")} />
        <Checkbox
          {...field("consent")}
          value="true"
          data-testid="contact-form-consent"
          description={
            <span className={styles.consentNotes}>
              <span data-testid="contact-form-data-request">
                {t.rich("dataRequest", {
                  email: (chunks) => (
                    <Link size="sm" href="mailto:andmekaitse@eis.ee">
                      {chunks}
                    </Link>
                  ),
                })}
              </span>
              <span data-testid="contact-form-consent-details">
                {t.rich("consentDetails", {
                  document: (chunks) => (
                    <Link size="sm" href={t("consentLinkHref")}>
                      {chunks}
                    </Link>
                  ),
                })}
              </span>
            </span>
          }
        >
          {t("consent")}
        </Checkbox>
        {turnstile.isEnabled && <div ref={containerRef} className={styles.captcha} />}
        <div aria-hidden="true" className={styles.trap}>
          <label>
            Website
            <input type="text" name={contactFormTrapField} tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
      </div>
      <div className={styles.actions}>
        <Button
          type="submit"
          data-testid="contact-form-submit"
          className={styles.submit}
          iconRight={<Icon.ArrowDown />}
          isPending={status === "pending"}
        >
          {t("submit")}
        </Button>
        <div role="status" data-testid="contact-form-status">
          {status === "invalid" && (
            <span key={attempt} className={styles.srOnly}>
              {t("errorCount", { count: errorCount })}
            </span>
          )}
          {status === "success" && (
            <Typography.Text size="base" className={styles.message}>
              {t("success")}
            </Typography.Text>
          )}
          {status === "captcha" && (
            <Typography.Text key={attempt} size="base" className={styles.error}>
              {t("captchaFailure")}
            </Typography.Text>
          )}
          {status === "error" && (
            <Typography.Text size="base" className={styles.error}>
              {t("failure")}
            </Typography.Text>
          )}
        </div>
      </div>
    </form>
  );
};
