"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import type { InvoiceData, LineItem } from "@/types/invoice";

interface InvoiceFormProps {
  invoice: InvoiceData;
  onChange: (invoice: InvoiceData) => void;
}

export function InvoiceForm({ invoice, onChange }: InvoiceFormProps) {
  const updateField = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
    onChange({ ...invoice, [key]: value });
  };

  const updateFrom = (field: keyof InvoiceData["from"], value: string) => {
    onChange({ ...invoice, from: { ...invoice.from, [field]: value } });
  };

  const updateTo = (field: keyof InvoiceData["to"], value: string) => {
    onChange({ ...invoice, to: { ...invoice.to, [field]: value } });
  };

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    const items = invoice.items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    onChange({ ...invoice, items });
  };

  const addItem = () => {
    onChange({
      ...invoice,
      items: [
        ...invoice.items,
        { id: crypto.randomUUID(), description: "", quantity: 1, unitPrice: 0 },
      ],
    });
  };

  const removeItem = (id: string) => {
    if (invoice.items.length <= 1) return;
    onChange({ ...invoice, items: invoice.items.filter((i) => i.id !== id) });
  };

  return (
    <div className="space-y-6">
      {/* Invoice Details */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="invoiceNumber">Invoice Number</Label>
            <Input
              id="invoiceNumber"
              value={invoice.invoiceNumber}
              onChange={(e) => updateField("invoiceNumber", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select value={invoice.currency} onValueChange={(v) => v && updateField("currency", v)}>
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (&euro;)</SelectItem>
                <SelectItem value="GBP">GBP (&pound;)</SelectItem>
                <SelectItem value="ZMW">ZMW (K)</SelectItem>
                <SelectItem value="ZAR">ZAR (R)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Invoice Date</Label>
            <Input
              id="date"
              type="date"
              value={invoice.date}
              onChange={(e) => updateField("date", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={invoice.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* From / To */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">From</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label>Name / Company</Label>
              <Input value={invoice.from.name} onChange={(e) => updateFrom("name", e.target.value)} placeholder="Your company name" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={invoice.from.email} onChange={(e) => updateFrom("email", e.target.value)} placeholder="you@company.com" />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea value={invoice.from.address} onChange={(e) => updateFrom("address", e.target.value)} placeholder="Street, City, Country" rows={2} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Bill To</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label>Name / Company</Label>
              <Input value={invoice.to.name} onChange={(e) => updateTo("name", e.target.value)} placeholder="Client name" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={invoice.to.email} onChange={(e) => updateTo("email", e.target.value)} placeholder="client@company.com" />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea value={invoice.to.address} onChange={(e) => updateTo("address", e.target.value)} placeholder="Street, City, Country" rows={2} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Line Items */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Line Items</CardTitle>
            <Button variant="outline" size="sm" onClick={addItem}>
              <Plus className="h-4 w-4 mr-1" /> Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-[1fr_80px_100px_36px] gap-2 text-sm font-medium text-muted-foreground px-1">
              <span>Description</span>
              <span>Qty</span>
              <span>Price</span>
              <span />
            </div>
            <Separator />
            {invoice.items.map((item) => (
              <div key={item.id} className="grid grid-cols-[1fr_80px_100px_36px] gap-2 items-center">
                <Input
                  value={item.description}
                  onChange={(e) => updateItem(item.id, "description", e.target.value)}
                  placeholder="Item description"
                />
                <Input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, "quantity", Number(e.target.value) || 1)}
                />
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={item.unitPrice || ""}
                  onChange={(e) => updateItem(item.id, "unitPrice", Number(e.target.value) || 0)}
                  placeholder="0.00"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => removeItem(item.id)}
                  disabled={invoice.items.length <= 1}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tax & Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={invoice.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Payment terms, thank you note, etc."
              rows={3}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Tax</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                min={0}
                max={100}
                step={0.5}
                value={invoice.taxRate || ""}
                onChange={(e) => updateField("taxRate", Number(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
