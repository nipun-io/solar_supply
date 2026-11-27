"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, WhatsApp } from "@/components/icons";
import {
  businessTypes,
  productCategories,
  quantityBands,
} from "@/lib/content";
import {
  isConfigured,
  siteConfig,
  whatsappHref,
} from "@/lib/site";

type FormValues = {
  name: string;
  business: string;
  businessType: string;
  phone: string;
  email: string;
  cityPin: string;
  product: string;
  quantity: string;
  details: string;
  consent: boolean;
  website: string;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const productOptions = [
  ...productCategories.map((product) => product.name),
  "Bulk / project procurement",
  "Multiple categories",
  "Not sure yet",
];

const initialValues: FormValues = {
  name: "",
  business: "",
  businessType: "",
  phone: "",
  email: "",
  cityPin: "",
  product: "",
  quantity: "",
  details: "",
  consent: false,
  website: "",
};

function validate(values: FormValues, defaultProduct: string): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (values.business.trim().length < 2)
    errors.business = "Enter your business or company name.";
  if (!values.businessType)
    errors.businessType = "Select the option that best describes your business.";

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Enter a phone number we can reach you on.";
  else if (digits.length < 10)
    errors.phone = "Enter a valid phone number with at least 10 digits.";

  if (!values.email.trim()) errors.email = "Enter your business email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";

  if (values.cityPin.trim().length < 2)
    errors.cityPin = "Enter your city or PIN code.";

  if (!values.product && !defaultProduct)
    errors.product = "Select the product category you are enquiring about.";
  if (!values.quantity)
    errors.quantity = "Select an approximate quantity band.";

  if (!values.consent)
    errors.consent = "Please confirm we may contact you about this enquiry.";

  return errors;
}

export function EnquiryForm({
  defaultProduct = "",
  compact = false,
}: {
  defaultProduct?: string;
  compact?: boolean;
}) {
  const [values, setValues] = useState<FormValues>({
    ...initialValues,
    product: defaultProduct,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [delivered, setDelivered] = useState<boolean | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values, defaultProduct);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      const node = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstKey}"]`,
      );
      node?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          product: values.product || defaultProduct,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        if (data.errors) setErrors(data.errors as Errors);
        setServerMessage(
          data.error ??
            "We could not submit the enquiry. Please check the form and try again.",
        );
        return;
      }

      setDelivered(Boolean(data.delivered));
      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error — please try again, or use the contact details on this page.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="card p-6 sm:p-8" role="status" aria-live="polite">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-4 font-display text-[1.3rem] font-semibold text-navy-900">
          Enquiry received
        </h2>
        <p className="mt-2 max-w-md text-[0.92rem] leading-relaxed text-muted">
          Thank you, {values.name.split(" ")[0] || "there"}. Your requirement has
          been validated and includes everything our team needs to start
          preparing a quotation.
        </p>

        <dl className="mt-6 grid gap-3 rounded-xl bg-ivory p-4 text-[0.84rem] sm:grid-cols-2">
          <div>
            <dt className="text-muted">Business</dt>
            <dd className="font-semibold text-navy-900">{values.business}</dd>
          </div>
          <div>
            <dt className="text-muted">Requirement</dt>
            <dd className="font-semibold text-navy-900">
              {values.product || defaultProduct}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Quantity</dt>
            <dd className="font-semibold text-navy-900">{values.quantity}</dd>
          </div>
          <div>
            <dt className="text-muted">Contact</dt>
            <dd className="font-semibold text-navy-900">
              {values.phone} · {values.email}
            </dd>
          </div>
        </dl>

        {delivered === false ? (
          <div className="mt-5 rounded-xl border border-warning/30 bg-gold-50 p-4 text-[0.82rem] leading-relaxed text-navy-800">
            <p className="font-semibold">Delivery not yet connected</p>
            <p className="mt-1">
              This deployment has no enquiry destination configured, so the
              submission was validated but not routed to the Vasper team. Set
              <code className="mx-1 rounded bg-white px-1.5 py-0.5 font-mono text-[0.75rem] text-navy-900">
                ENQUIRY_WEBHOOK_URL
              </code>
              or publish the business contact details in
              <code className="mx-1 rounded bg-white px-1.5 py-0.5 font-mono text-[0.75rem] text-navy-900">
                lib/site.ts
              </code>
              to receive enquiries.
            </p>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setValues({ ...initialValues, product: defaultProduct });
            setStatus("idle");
            setDelivered(null);
          }}
          className="btn btn-outline btn-sm mt-6"
        >
          Submit another requirement
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={`card ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[1.25rem] font-semibold text-navy-900">
            Request a business quotation
          </h2>
          <p className="mt-1 text-[0.84rem] text-muted">
            Business purchases only. Fields marked * are required.
          </p>
        </div>
        <span className="rounded-full bg-navy-50 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-navy-700">
          Trade enquiries
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          required
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
          placeholder="Your name"
        />
        <Field
          label="Business name"
          name="business"
          required
          autoComplete="organization"
          value={values.business}
          error={errors.business}
          onChange={(value) => update("business", value)}
          placeholder="Company or firm name"
        />

        <SelectField
          label="Business type"
          name="businessType"
          required
          value={values.businessType}
          error={errors.businessType}
          onChange={(value) => update("businessType", value)}
          placeholder="Select business type"
          options={businessTypes}
        />
        <Field
          label="Phone number"
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
          placeholder="+91"
        />

        <Field
          label="Business email"
          name="email"
          required
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
          placeholder="name@company.com"
        />
        <Field
          label="City / PIN code"
          name="cityPin"
          required
          autoComplete="address-level2"
          value={values.cityPin}
          error={errors.cityPin}
          onChange={(value) => update("cityPin", value)}
          placeholder="City or PIN code"
        />

        <SelectField
          label="Product requirement"
          name="product"
          required
          value={values.product}
          error={errors.product}
          onChange={(value) => update("product", value)}
          placeholder="Select a category"
          options={productOptions}
        />
        <SelectField
          label="Approximate quantity"
          name="quantity"
          required
          value={values.quantity}
          error={errors.quantity}
          onChange={(value) => update("quantity", value)}
          placeholder="Select a quantity band"
          options={quantityBands}
        />

        <div className="sm:col-span-2">
          <label htmlFor="details" className="field-label">
            Project details
          </label>
          <textarea
            id="details"
            name="details"
            rows={4}
            value={values.details}
            onChange={(event) => update("details", event.target.value)}
            className="field resize-y"
            placeholder="Specification, system size, delivery location, timeline, or a bill of materials summary."
            aria-describedby="details-hint"
          />
          <p id="details-hint" className="field-hint">
            Optional, but the more specific the requirement, the more useful the
            quotation.
          </p>
        </div>

        {/* Honeypot — hidden from assistive tech and users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[0.8rem] leading-relaxed text-muted">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-navy-900 accent-navy-900"
          />
          <span>
            I confirm this is a business enquiry and agree to be contacted by
            Vasper Energy about this requirement. *
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="field-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {status === "error" && serverMessage ? (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-error/25 bg-error/5 px-4 py-3 text-[0.84rem] font-medium text-error"
        >
          {serverMessage}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn btn-gold w-full sm:w-auto"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Request Latest Price"}
          {status === "submitting" ? null : (
            <ArrowRight className="btn-arrow" />
          )}
        </button>
        {isConfigured(siteConfig.contact.whatsapp) ? (
          <a
            href={whatsappHref(
              siteConfig.contact.whatsapp,
              "Hello Vasper Energy, I have a solar equipment requirement.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline w-full sm:w-auto"
          >
            <WhatsApp />
            WhatsApp instead
          </a>
        ) : null}
      </div>

      <p className="mt-4 text-[0.72rem] leading-relaxed text-muted">
        Your details are used only to respond to this enquiry. Quotations are
        prepared against the requirement you share; published prices are not
        maintained on this site.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  required,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "tel" | "email" | "text" | "numeric";
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {required ? <span className="ml-0.5 text-gold-700">*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className="field"
        {...rest}
      />
      {error ? (
        <p id={errorId} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  error,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder: string;
  error?: string;
  required?: boolean;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label}
        {required ? <span className="ml-0.5 text-gold-700">*</span> : null}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className="field appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-9"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235B6475' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <p id={errorId} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
