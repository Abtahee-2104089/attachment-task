"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { Id } from "@/convex/_generated/dataModel";

type Tier = { _id: Id<"donationTiers">; label: string; amountCents: number; description: string; stripePaymentLink?: string; stripePriceId?: string; order: number };

const FIELDS: CrudField<Tier>[] = [
  { key: "label", label: "Label" },
  { key: "amountCents", label: "Amount (cents, 0 for custom)", type: "number" },
  { key: "stripePriceId", label: "Stripe Price ID" },
  { key: "stripePaymentLink", label: "Stripe Payment Link" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "order", label: "Order", type: "number" },
];

export function DonationsPanel() {
  const items = useQuery(api.donations.list) as Tier[] | undefined;
  const create = useMutation(api.donations.create);
  const update = useMutation(api.donations.update);
  const remove = useMutation(api.donations.remove);

  return (
    <CrudPanel<Tier>
      title="Donation Tiers"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"donationTiers">, label: "Small", amountCents: 2500, description: "", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => {
        await create({
          label: d.label as string,
          amountCents: Number(d.amountCents) || 0,
          description: d.description as string,
          stripePriceId: (d.stripePriceId as string) || undefined,
          stripePaymentLink: (d.stripePaymentLink as string) || undefined,
          order: Number(d.order) || 0,
        });
      }}
      onUpdate={async (id, d) => {
        await update({
          id: id as Id<"donationTiers">,
          label: d.label as string,
          amountCents: Number(d.amountCents) || 0,
          description: d.description as string,
          stripePriceId: (d.stripePriceId as string) || undefined,
          stripePaymentLink: (d.stripePaymentLink as string) || undefined,
          order: Number(d.order) || 0,
        });
      }}
      onRemove={async (id) => { await remove({ id: id as Id<"donationTiers"> }); }}
    />
  );
}