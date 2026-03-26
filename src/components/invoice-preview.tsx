"use client";

import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { InvoiceData } from "@/types/invoice";
import { calculateSubtotal, calculateTax, calculateTotal, formatCurrency } from "@/types/invoice";

interface InvoicePreviewProps {
  invoice: InvoiceData;
}

const statusColors = {
  draft: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  sent: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
};

export function InvoicePreview({ invoice }: InvoicePreviewProps) {
  const subtotal = calculateSubtotal(invoice.items);
  const tax = calculateTax(subtotal, invoice.taxRate);
  const total = calculateTotal(invoice.items, invoice.taxRate);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    try {
      return format(new Date(dateStr + "T00:00:00"), "MMM dd, yyyy");
    } catch {
      return dateStr;
    }
  };

  return (
    <div id="invoice-preview" className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm p-8 space-y-6 print:shadow-none print:border-none">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">INVOICE</h1>
          <p className="text-sm text-muted-foreground mt-1">{invoice.invoiceNumber}</p>
        </div>
        <Badge className={`${statusColors[invoice.status]} border-none text-xs font-medium px-3 py-1`}>
          {invoice.status.toUpperCase()}
        </Badge>
      </div>

      {/* Dates */}
      <div className="flex gap-8 text-sm">
        <div>
          <span className="text-muted-foreground">Date: </span>
          <span className="font-medium">{formatDate(invoice.date)}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Due: </span>
          <span className="font-medium">{formatDate(invoice.dueDate)}</span>
        </div>
      </div>

      <Separator />

      {/* From / To */}
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">From</p>
          <p className="font-semibold text-zinc-900 dark:text-zinc-50">{invoice.from.name || "Your Company"}</p>
          {invoice.from.email && <p className="text-sm text-muted-foreground">{invoice.from.email}</p>}
          {invoice.from.address && (
            <p className="text-sm text-muted-foreground whitespace-pre-line">{invoice.from.address}</p>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Bill To</p>
          <p className="font-semibold text-zinc-900 dark:text-zinc-50">{invoice.to.name || "Client Name"}</p>
          {invoice.to.email && <p className="text-sm text-muted-foreground">{invoice.to.email}</p>}
          {invoice.to.address && (
            <p className="text-sm text-muted-foreground whitespace-pre-line">{invoice.to.address}</p>
          )}
        </div>
      </div>

      <Separator />

      {/* Line Items Table */}
      <div>
        <div className="grid grid-cols-[1fr_60px_90px_90px] gap-2 text-xs font-semibold uppercase text-muted-foreground tracking-wider pb-2">
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Price</span>
          <span className="text-right">Total</span>
        </div>
        <Separator className="mb-3" />
        {invoice.items.map((item) => (
          <div key={item.id} className="grid grid-cols-[1fr_60px_90px_90px] gap-2 py-2 text-sm">
            <span className="text-zinc-900 dark:text-zinc-100">{item.description || "—"}</span>
            <span className="text-right text-muted-foreground">{item.quantity}</span>
            <span className="text-right text-muted-foreground">
              {formatCurrency(item.unitPrice, invoice.currency)}
            </span>
            <span className="text-right font-medium text-zinc-900 dark:text-zinc-100">
              {formatCurrency(item.quantity * item.unitPrice, invoice.currency)}
            </span>
          </div>
        ))}
      </div>

      <Separator />

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatCurrency(subtotal, invoice.currency)}</span>
          </div>
          {invoice.taxRate > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax ({invoice.taxRate}%)</span>
              <span>{formatCurrency(tax, invoice.currency)}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(total, invoice.currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <>
          <Separator />
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-1">Notes</p>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{invoice.notes}</p>
          </div>
        </>
      )}

      {/* Footer */}
      <div className="pt-4 text-center">
        <p className="text-xs text-muted-foreground">
          Generated with InvoiceFlow
        </p>
      </div>
    </div>
  );
}
