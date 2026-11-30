"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useTranslations } from "next-intl";

import { contactRequestFields, parseContactRequest, sendContactRequest } from "../lib/contact-request";

import type { FormEvent } from "react";
import type { ContactRequestErrors, ContactRequestField } from "../lib/contact-request";
import type { ContactFormTurnstile } from "./use-contact-form-turnstile.vm";

export const contactFormTrapField = "website";

export type ContactFormStatus = "idle" | "invalid" | "pending" | "success" | "error" | "captcha";

const readValues = (form: HTMLFormElement): Record<ContactRequestField, unknown> => {
  const data = new FormData(form);

  return Object.fromEntries(
    contactRequestFields.map((field) => [field, field === "consent" ? data.has(field) : (data.get(field) ?? "")]),
  ) as Record<ContactRequestField, unknown>;
};

const readTrap = (form: HTMLFormElement, startedAt: number) => {
  const website = new FormData(form).get(contactFormTrapField);

  return { website: typeof website === "string" ? website : "", elapsed_ms: Date.now() - startedAt };
};

const focusField = (form: HTMLFormElement, field: ContactRequestField) => {
  const element = form.elements.namedItem(field);

  if (element instanceof HTMLElement) {
    element.focus();
  }
};

const noTurnstile: ContactFormTurnstile = { isEnabled: false, token: null, reset: () => undefined };

export const useContactFormViewModel = (turnstile: ContactFormTurnstile = noTurnstile) => {
  const t = useTranslations("pageBuilder.blockContactForm");
  const [errors, setErrors] = useState<ContactRequestErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [errorCount, setErrorCount] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "invalid") summaryRef.current?.focus();
  }, [status, attempt]);

  const focusErrorField = useCallback((field: ContactRequestField) => {
    if (formRef.current) focusField(formRef.current, field);
  }, []);

  const clearError = useCallback((field: ContactRequestField) => {
    setErrors((current) => {
      if (current[field] === undefined) return current;

      const next = { ...current };

      delete next[field];

      return next;
    });
  }, []);

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const form = event.currentTarget;
      const { request, errors: found } = parseContactRequest(readValues(form));

      setAttempt((current) => current + 1);

      if (request === null) {
        setErrors(found);
        setErrorCount(Object.keys(found).length);
        setStatus("invalid");

        return;
      }

      setErrors({});
      setErrorCount(0);

      if (turnstile.isEnabled && turnstile.token === null) {
        setStatus("captcha");
        return;
      }

      setStatus("pending");

      const result = await sendContactRequest(
        request,
        readTrap(form, startedAt.current),
        t("consent"),
        turnstile.token,
      );

      if (result === "success") {
        form.reset();
        startedAt.current = Date.now();
      }

      if (turnstile.isEnabled) turnstile.reset();

      setStatus(result === "success" ? "success" : result === "captcha" ? "captcha" : "error");
    },
    [t, turnstile],
  );

  return { errors, errorCount, attempt, status, formRef, summaryRef, clearError, focusErrorField, submit };
};
