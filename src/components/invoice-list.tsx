"use client";

import { FileText, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { InvoiceData } from "@/types/invoice";
import { calculateTotal, formatCurrency } from "@/types/invoice";

interface InvoiceListProps {
  invoices: InvoiceData[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

const statusColors = {
  draft: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  sent: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
};

export function InvoiceList({ invoices, selectedId, onSelect, onNew, onDelete }: InvoiceListProps) {
  return (
    <div className="space-y-3">
      <Button onClick={onNew} className="w-full" size="sm">
        <Plus className="h-4 w-4 mr-2" /> New Invoice
      </Button>

      <AnimatePresence mode="popLayout">
        {invoices.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8 text-muted-foreground"
          >
            <FileText className="h-10 w-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No invoices yet</p>
            <p className="text-xs">Create your first invoice above</p>
          </motion.div>
        )}

        {invoices.map((inv) => (
          <motion.div
            key={inv.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Card
              className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                selectedId === inv.id
                  ? "ring-2 ring-primary bg-primary/5"
                  : "hover:bg-accent/50"
              }`}
              onClick={() => onSelect(inv.id)}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold truncate">{inv.invoiceNumber}</p>
                    <Badge className={`${statusColors[inv.status]} border-none text-[10px] px-1.5 py-0`}>
                      {inv.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {inv.to.name || "No client"}
                  </p>
                  <p className="text-sm font-bold text-primary">
                    {formatCurrency(calculateTotal(inv.items, inv.taxRate), inv.currency)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(inv.id);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
