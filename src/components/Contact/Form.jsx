import React, { useState } from "react";
import { profile } from "../../data/profile";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
];

const initialErrors = Object.fromEntries(fields.map(({ name }) => [name, ""]));

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldMessages = {
  name: {
    empty: "Hey, what should I call you?",
  },
  email: {
    empty: "Drop your email so I can write back.",
    invalid: "That email looks off. Add a real inbox with an @ and domain.",
  },
  subject: {
    empty: "Give this message a quick headline.",
  },
  message: {
    empty: "Don't leave me guessing. Say what's on your mind.",
  },
};

const getFieldError = (name, value) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return fieldMessages[name]?.empty || "";
  }

  if (name === "email" && !emailPattern.test(trimmedValue)) {
    return fieldMessages.email.invalid;
  }

  return "";
};

const Form = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = ({ target }) => {
    const { name, value } = target;
    const nextFieldError = getFieldError(name, value);

    if (status.type === "error" || status.type === "success") {
      setStatus({ type: "idle", message: "" });
    }

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: nextFieldError,
      }));
    }

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleBlur = ({ target }) => {
    const { name, value } = target;

    if (!(name in initialErrors)) {
      return;
    }

    const nextFieldError = getFieldError(name, value);

    setErrors((current) => ({
      ...current,
      [name]: nextFieldError,
    }));
  };

  const validateForm = () => {
    const nextErrors = Object.fromEntries(
      fields.map(({ name }) => [name, getFieldError(name, formData[name])]),
    );

    setErrors(nextErrors);

    return fields.find(({ name }) => nextErrors[name])?.name;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const invalidField = validateForm();
    if (invalidField) {
      event.currentTarget.elements[invalidField].focus();
      setStatus({ type: "idle", message: "" });
      return;
    }

    setStatus({ type: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || `The form is unavailable. Email ${profile.email} directly.`);
      }

      setFormData(initialForm);
      setErrors(initialErrors);
      setStatus({ type: "success", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || `The form is unavailable. Email ${profile.email} directly.`,
      });
    }
  };

  return (
    <form className="portfolio-form" onSubmit={handleSubmit} noValidate>
      {fields.map(({ name, label, type = "text", autoComplete }) => {
        const id = `portfolio-form-${name}`;
        const commonProps = {
          id,
          name,
          value: formData[name],
          required: true,
          onChange: handleChange,
          onBlur: handleBlur,
          "aria-invalid": Boolean(errors[name]),
          "aria-describedby": errors[name] ? `${id}-error` : undefined,
        };

        return (
          <div className={`portfolio-form-field portfolio-form-field--${name}`} key={name}>
            <label htmlFor={id}>{label}</label>
            {name === "message" ? (
              <textarea {...commonProps} rows={4} />
            ) : (
              <input {...commonProps} type={type} autoComplete={autoComplete} />
            )}
            {errors[name] && <p id={`${id}-error`} className="portfolio-form-error">{errors[name]}</p>}
          </div>
        );
      })}
      <div hidden>
        <input
          type="text"
          name="company"
          aria-label="Company"
          value={formData.company}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="portfolio-form-actions">
        <button className="portfolio-button" type="submit" disabled={status.type === "loading"}>
          {status.type === "loading" ? "Sending…" : "Send message"}
        </button>
        <div role="status" aria-live="polite">
          {status.type === "success" && <p>Message sent.</p>}
          {status.type === "error" && <p className="portfolio-form-error">{status.message}</p>}
        </div>
      </div>
    </form>
  );
};

export default Form;
