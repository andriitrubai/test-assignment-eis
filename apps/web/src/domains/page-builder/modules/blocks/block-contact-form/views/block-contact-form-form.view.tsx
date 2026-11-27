"use client";

import { useTranslations } from "next-intl";

import { Icon } from "@eis/dds-assets";
import { Button, Input, Textarea } from "@eis/dds-ui";

import { blockContactFormFormViewStyles as styles } from "./block-contact-form-form.view.styles";

export const BlockContactFormFormView = () => {
  const t = useTranslations("pageBuilder.blockContactForm");

  return (
    <form className={styles.form} noValidate>
      <div className={styles.fields}>
        <Input.Root name="name" autoComplete="name" label={t("name")} placeholder={t("name")} />
        <Input.Root name="email" type="email" autoComplete="email" label={t("email")} placeholder={t("email")} />
        <Input.Root name="phone" type="tel" autoComplete="tel" label={t("phone")} placeholder={t("phone")} />
        <Input.Root
          name="company_name"
          autoComplete="organization"
          label={t("companyName")}
          placeholder={t("companyName")}
        />
        <Textarea name="message" label={t("message")} placeholder={t("message")} />
      </div>
      <Button type="submit" className={styles.submit} iconRight={<Icon.ArrowDown />}>
        {t("submit")}
      </Button>
    </form>
  );
};
