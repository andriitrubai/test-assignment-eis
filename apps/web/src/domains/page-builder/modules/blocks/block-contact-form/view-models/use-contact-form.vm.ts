"use client";

import { useCallback, useState } from "react";

import { contactRequestFields, parseContactRequest, sendContactRequest } from "../lib/contact-request";

import type { FormEvent } from "react";
import type { ContactRequestErrors, ContactRequestField } from "../lib/contact-request";

export type ContactFormStatus = "idle" | "pending" | "success" | "error";

const readValues = (form: HTMLFormElement): Record<ContactRequestField, unknown> => {
  const data = new FormData(form);

  return Object.fromEntries(contactRequestFields.map((field) => [field, data.get(field) ?? ""])) as Record<
    ContactRequestField,
    unknown
  >;
};

const focusField = (form: HTMLFormElement, field: ContactRequestField) => {
  const element = form.elements.namedItem(field);

  if (element instanceof HTMLElement) {
    element.focus();
  }
};

export const useContactFormViewModel = () => {
  const [errors, setErrors] = useState<ContactRequestErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  const clearError = useCallback((field: ContactRequestField) => {
    setErrors((current) => {
      if (current[field] === undefined) return current;

      const next = { ...current };

      delete next[field];

      return next;
    });
  }, []);

  const submit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const { request, errors: found } = parseContactRequest(readValues(form));

    if (request === null) {
      setErrors(found);
      setStatus("idle");

      const first = contactRequestFields.find((field) => found[field] !== undefined);

      if (first) focusField(form, first);

      return;
    }

    setErrors({});
    setStatus("pending");

    const sent = await sendContactRequest(request);

    if (sent) {
      form.reset();
    }

    setStatus(sent ? "success" : "error");
  }, []);

  return { errors, status, clearError, submit };
};
