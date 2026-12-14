"use client";

import React, { useState } from "react";
import { FABRICS } from "@/data/fabrics";

interface InquiryState {
  contactName: string;
  companyName: string;
  email: string;
  market: string;
  buyerType: string;
  fabric: string;
  specifications: string;
}

const INITIAL_STATE: InquiryState = {
  contactName: "",
  companyName: "",
  email: "",
  market: "United States",
  buyerType: "Manufacturer / Garment Maker",
  fabric: FABRICS[0].name,
  specifications: "",
};

export function SwatchInquiryForm() {
  const [form, setForm] = useState<InquiryState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState<InquiryState | null>(null);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(form);
  }

  if (submitted) {
    return (
      <div className="border border-mulberry/30 bg-soft-ivory p-6 sm:p-8 space-y-5">
        <div className="border-b border-hairline pb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-brass">
              Sample &amp; Trade Brief Prepared
            </p>
            <h3 className="font-display text-2xl font-medium text-mulberry mt-1">
              Inquiry Recorded for {submitted.companyName || submitted.contactName}
            </h3>
          </div>
          <span className="border border-mulberry px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-mulberry">
            Draft Ready
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
              Buyer / Contact
            </dt>
            <dd className="text-mulberry font-medium mt-0.5">
              {submitted.contactName} ({submitted.email})
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
              Destination Market &amp; Role
            </dt>
            <dd className="text-mulberry font-medium mt-0.5">
              {submitted.market} · {submitted.buyerType}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
              Requested Cotton Quality
            </dt>
            <dd className="text-mulberry font-semibold mt-0.5">
              {submitted.fabric}
            </dd>
          </div>
          {submitted.specifications && (
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-mauve">
                Target Width / GSM / Finish Notes
              </dt>
              <dd className="text-mulberry/90 mt-0.5 whitespace-pre-line">
                {submitted.specifications}
              </dd>
            </div>
          )}
        </dl>

        <p className="text-xs text-muted-mauve border-t border-hairline pt-4">
          Note: This static frontend captures your structured swatch specification preview. Connect an email or CRM endpoint to transmit export inquiries directly.
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL_STATE);
          }}
          className="border border-mulberry bg-mulberry px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-soft-ivory hover:bg-mulberry-deep transition-colors"
        >
          Prepare Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-soft-ivory p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contactName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Full Name *
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            value={form.contactName}
            onChange={handleChange}
            placeholder="e.g., Priya Nair / Sourcing Lead"
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry placeholder:text-muted-mauve/70 focus:border-mulberry focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Company / Mill / Converter *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={form.companyName}
            onChange={handleChange}
            placeholder="Company legal or trade name"
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry placeholder:text-muted-mauve/70 focus:border-mulberry focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="sourcing@company.com"
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry placeholder:text-muted-mauve/70 focus:border-mulberry focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="market"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Destination Market
          </label>
          <select
            id="market"
            name="market"
            value={form.market}
            onChange={handleChange}
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry focus:border-mulberry focus:outline-none"
          >
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Other International Market">
              Other International Market
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="buyerType"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Business Type
          </label>
          <select
            id="buyerType"
            name="buyerType"
            value={form.buyerType}
            onChange={handleChange}
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry focus:border-mulberry focus:outline-none"
          >
            <option value="Manufacturer / Garment Maker">
              Manufacturer / Garment Maker
            </option>
            <option value="Wholesaler / Distributor">
              Wholesaler / Distributor
            </option>
            <option value="Dye-House / Printer / Processor">
              Dye-House / Printer / Processor
            </option>
            <option value="Textile Importer / Agent">
              Textile Importer / Agent
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-fabric"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
          >
            Primary Fabric Interest
          </label>
          <select
            id="inquiry-fabric"
            name="fabric"
            value={form.fabric}
            onChange={handleChange}
            className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry focus:border-mulberry focus:outline-none"
          >
            {FABRICS.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="specifications"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-mulberry"
        >
          Target Specifications (Width, GSM, Reed/Pick, Finish, Yardage)
        </label>
        <textarea
          id="specifications"
          name="specifications"
          rows={3}
          value={form.specifications}
          onChange={handleChange}
          placeholder="Specify target finished or greige width, GSM range, yarn count, RFD/bleached/dyed preference, and sample dispatch address."
          className="w-full border border-hairline bg-white/80 px-3.5 py-2.5 text-sm text-mulberry placeholder:text-muted-mauve/70 focus:border-mulberry focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted-mauve">
          Swatch cards are labelled with construction, width, finish, and batch reference.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center bg-mulberry px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-soft-ivory hover:bg-mulberry-deep transition-colors"
        >
          Submit Swatch Request
        </button>
      </div>
    </form>
  );
}
