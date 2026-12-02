"use client";

import { useTranslations } from "next-intl";

import { routingNewTabHintStyles as styles } from "./routing-new-tab-hint.styles";

export const useNewTabLabel = (): string => useTranslations("app.link")("newTab");

export const NewTabHint = () => <span className={styles.hint}> ({useNewTabLabel()})</span>;
