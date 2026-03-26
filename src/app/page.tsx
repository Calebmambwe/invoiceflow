"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Download, Save, FileText, Menu } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { InvoiceForm } from "@/components/invoice-form";
import { InvoicePreview } from "@/components/invoice-preview";
import { InvoiceList } from "@/components/invoice-list";
import { useInvoices } from "@/hooks/use-invoices";
import { createEmptyInvoice } from "@/types/invoice";
import type { InvoiceData } from "@/types/invoice";

export default function Home() {
  const { invoices, saveInvoice, deleteInvoice, loaded } = useInvoices();
  const [currentInvoice, setCurrentInvoice] = useState<InvoiceData>(createEmptyInvoice());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelect = useCallback(
    (id: string) => {
      const inv = invoices.find((i) => i.id === id);
      if (inv) {
        setCurrentInvoice(inv);
        setSelectedId(id);
        setSidebarOpen(false);
      }
    },
    [invoices]
  );

  const handleNew = useCallback(() => {
    const newInv = createEmptyInvoice();
    setCurrentInvoice(newInv);
    setSelectedId(null);
    setSidebarOpen(false);
  }, []);

  const handleSave = useCallback(() => {
    saveInvoice(currentInvoice);
    setSelectedId(currentInvoice.id);
    toast.success("Invoice saved");
  }, [currentInvoice, saveInvoice]);

  const handleDelete = useCallback(
    (id: string) => {
      deleteInvoice(id);
      if (selectedId === id) {
        handleNew();
      }
      toast.success("Invoice deleted");
    },
    [deleteInvoice, selectedId, handleNew]
  );

  const handleDownloadPDF = useCallback(() => {
    window.print();
    toast.success("Print dialog opened — save as PDF");
  }, []);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const sidebar = (
    <div className="w-full h-full flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <h1 className="font-bold text-lg">InvoiceFlow</h1>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">Professional invoices, instantly</p>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <InvoiceList
          invoices={invoices}
          selectedId={selectedId}
          onSelect={handleSelect}
          onNew={handleNew}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 border-r bg-card flex-col shrink-0">
        {sidebar}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center justify-between px-4 h-14">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-9 w-9"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </Button>
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetContent side="left" className="w-72 p-0">
                  {sidebar}
                </SheetContent>
              </Sheet>

              <div className="lg:hidden flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-bold">InvoiceFlow</span>
              </div>

              <span className="hidden lg:inline text-sm text-muted-foreground">
                {currentInvoice.invoiceNumber}
                {selectedId ? " (saved)" : " (unsaved)"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-1.5" /> Save
              </Button>
              <Button size="sm" onClick={handleDownloadPDF}>
                <Download className="h-4 w-4 mr-1.5" /> PDF
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="lg:hidden p-4">
            <Tabs defaultValue="edit">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="edit">Edit</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="edit" className="mt-4">
                <InvoiceForm invoice={currentInvoice} onChange={setCurrentInvoice} />
              </TabsContent>
              <TabsContent value="preview" className="mt-4">
                <InvoicePreview invoice={currentInvoice} />
              </TabsContent>
            </Tabs>
          </div>

          <div className="hidden lg:grid lg:grid-cols-2 gap-6 p-6 h-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-y-auto pr-2"
            >
              <InvoiceForm invoice={currentInvoice} onChange={setCurrentInvoice} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="overflow-y-auto"
            >
              <div className="sticky top-0">
                <InvoicePreview invoice={currentInvoice} />
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @media print {
          body * { visibility: hidden; }
          #invoice-preview, #invoice-preview * { visibility: visible; }
          #invoice-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 40px;
          }
        }
      `}</style>
    </div>
  );
}
