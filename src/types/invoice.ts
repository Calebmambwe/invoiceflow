export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceData {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  from: {
    name: string;
    email: string;
    address: string;
  };
  to: {
    name: string;
    email: string;
    address: string;
  };
  items: LineItem[];
  notes: string;
  taxRate: number;
  currency: string;
  status: "draft" | "sent" | "paid";
  createdAt: string;
}

export function createEmptyInvoice(): InvoiceData {
  return {
    id: crypto.randomUUID(),
    invoiceNumber: `INV-${String(Date.now()).slice(-6)}`,
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    from: { name: "", email: "", address: "" },
    to: { name: "", email: "", address: "" },
    items: [{ id: crypto.randomUUID(), description: "", quantity: 1, unitPrice: 0 }],
    notes: "",
    taxRate: 0,
    currency: "USD",
    status: "draft",
    createdAt: new Date().toISOString(),
  };
}

export function calculateSubtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export function calculateTax(subtotal: number, taxRate: number): number {
  return subtotal * (taxRate / 100);
}

export function calculateTotal(items: LineItem[], taxRate: number): number {
  const subtotal = calculateSubtotal(items);
  return subtotal + calculateTax(subtotal, taxRate);
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
