"use client";

import { useState } from "react";

// TODO: post to a server action once a subscribers table exists.
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className="border-b border-ink pb-3 text-sm">
        Thank you. You&rsquo;re on the list.
      </p>
    );
  }

  return (
    <form
      className="flex border-b border-ink"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Email address"
        className="min-w-0 flex-1 bg-transparent py-3 text-sm placeholder:text-mute focus:outline-none"
      />
      <button type="submit" className="label py-3 pl-4 font-medium">
        Subscribe
      </button>
    </form>
  );
}
