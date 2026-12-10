import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ActionBar, AppShell, STICKY_ADD_CLASS } from "@/components/banquet/app-shell";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SearchableSelect } from "@/components/banquet/selects";
import { copyToClipboard } from "@/lib/banquet/clipboard";
import { formatDate } from "@/lib/banquet/common";
import { MessageLangPicker } from "@/components/banquet/message-lang-picker";
import { buildWhatsAppOrderMessage } from "@/lib/banquet/order";
import { whatsAppHandoverUrl } from "@/lib/banquet/checklist";
import {
  procurementDisplayName,
  procurementItemById,
  procurementSearchGroups,
} from "@/lib/banquet/procurement";
import { useI18n, type MsgLang } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/order")({
  head: () => ({
    meta: [
      { title: "Banquet Order — Eternity Banquet" },
      { name: "description", content: "Banquet material order list." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BanquetOrder,
});

type OrderRow = {
  id: string;
  category: string;
  itemId: string;
  quantity: string;
  price: string;
  remarks: string;
};

let nextRowId = 0;
function emptyRow(): OrderRow {
  nextRowId += 1;
  return {
    id: `order-${nextRowId}`,
    category: "",
    itemId: "",
    quantity: "",
    price: "",
    remarks: "",
  };
}

/** Quantity x price per unit, rounded to paise; 0 when either is missing. */
function rowTotal(row: Pick<OrderRow, "quantity" | "price">): number {
  const qty = Number(row.quantity);
  const price = Number(row.price);
  if (!Number.isFinite(qty) || !Number.isFinite(price) || qty <= 0 || price <= 0) return 0;
  return Math.round(qty * price * 100) / 100;
}

const inputClass =
  "h-10 rounded-lg border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:ring-amber-400 print:hidden";
const rowInputClass =
  "h-9 rounded-md border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:ring-amber-400 print:hidden";
const selectClass =
  "h-9 rounded-md border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-800 print:hidden";
const cellClass = "border border-amber-100 p-1.5 align-middle print:border-black";
const headCellClass =
  "border border-amber-100 bg-stone-50 px-2 py-1.5 text-left text-xs font-semibold text-amber-800 print:border-black print:bg-white";

function PrintValue({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`hidden whitespace-pre-wrap print:block ${className}`}>{value || " "}</span>
  );
}

function BanquetOrder() {
  const { t, lang, msgLang } = useI18n();
  const [title, setTitle] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [deliverTo, setDeliverTo] = useState("");
  const [notes, setNotes] = useState("");
  const [rows, setRows] = useState<OrderRow[]>(() => [emptyRow()]);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppDraft, setWhatsAppDraft] = useState("");

  const grandTotal = rows.reduce((sum, row) => sum + rowTotal(row), 0);

  const updateRow = (id: string, patch: Partial<Omit<OrderRow, "id">>) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const addRow = () => setRows((current) => [...current, emptyRow()]);
  const removeRow = (id: string) =>
    setRows((current) => (current.length <= 1 ? current : current.filter((row) => row.id !== id)));

  const buildMessage = (mode: MsgLang) =>
    buildWhatsAppOrderMessage(
      {
        title,
        mobileNo,
        eventDate: eventDate ? formatDate(eventDate, mode === "hi") : "",
        deliverTo,
        notes,
        lines: rows.map((row) => {
          const entry = procurementItemById(row.itemId);
          return {
            item: entry ? procurementDisplayName(entry, mode) : "",
            quantity: row.quantity,
            unit: entry?.unit ?? "",
            remarks: row.remarks,
          };
        }),
      },
      mode,
    );

  const copyMessage = async () => {
    if (!(await copyToClipboard(whatsAppDraft))) {
      toast.error(t("Unable to copy message"));
      return;
    }
    toast.success(t("Message copied"));
  };

  const confirmReset = () => {
    toast(t("Reset the order?"), {
      action: {
        label: t("Reset"),
        onClick: () => {
          setTitle("");
          setMobileNo("");
          setEventDate("");
          setDeliverTo("");
          setNotes("");
          setRows([emptyRow()]);
          toast.success(t("Order reset"));
        },
      },
      cancel: { label: t("Cancel"), onClick: () => undefined },
    });
  };

  return (
    <AppShell title="Product Order" className="banquet-checklist">
      <div className="mx-auto w-full max-w-4xl rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_16px_48px_-24px_rgba(120,90,40,0.35)] sm:p-6 print:max-w-none print:rounded-none print:border-black print:p-0 print:shadow-none max-sm:rounded-none max-sm:border-0 max-sm:pb-0 max-sm:shadow-none">
        <h1 className="font-display text-xl font-semibold tracking-tight text-amber-700 sm:text-2xl">
          {t("Banquet Order")}
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          {t("Products to order — print it or send on WhatsApp")}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4">
          <div>
            <Label htmlFor="order-title" className="text-xs font-medium text-stone-700">
              {t("Order for")}
            </Label>
            <Input
              id="order-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={t("Client / event")}
              className={`mt-1.5 ${inputClass}`}
            />
            <PrintValue value={title} className="border-b border-stone-400 pb-0.5" />
          </div>
          <div>
            <Label htmlFor="order-mobile" className="text-xs font-medium text-stone-700">
              {t("Mobile No.")}
            </Label>
            <Input
              id="order-mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={mobileNo}
              onChange={(event) => setMobileNo(event.target.value)}
              placeholder={t("Mobile no.")}
              className={`mt-1.5 ${inputClass}`}
            />
            <PrintValue value={mobileNo} className="border-b border-stone-400 pb-0.5" />
          </div>
          <div>
            <Label htmlFor="order-date" className="text-xs font-medium text-stone-700">
              {t("Required on")}
            </Label>
            <Input
              id="order-date"
              type="date"
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
              className={`mt-1.5 ${inputClass}`}
            />
            <PrintValue
              value={eventDate ? formatDate(eventDate) : ""}
              className="border-b border-stone-400 pb-0.5"
            />
          </div>
          <div>
            <Label htmlFor="order-deliver" className="text-xs font-medium text-stone-700">
              {t("Deliver to")}
            </Label>
            <Input
              id="order-deliver"
              value={deliverTo}
              onChange={(event) => setDeliverTo(event.target.value)}
              placeholder={t("Venue / address")}
              className={`mt-1.5 ${inputClass}`}
            />
            <PrintValue value={deliverTo} className="border-b border-stone-400 pb-0.5" />
          </div>
        </div>

        <section aria-labelledby="order-products-heading" className="mt-4">
          <h2 id="order-products-heading" className="sr-only">
            {t("Products")}
          </h2>
          <div>
            <div className="overflow-x-auto print:overflow-visible">
              <table className="print-grid w-full min-w-[44rem] m-cards border-collapse text-sm print:min-w-0">
                <thead>
                  <tr>
                    <th scope="col" className={`${headCellClass} w-10`}>
                      #
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Category")}
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Product")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-24`}>
                      {t("Qty")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-16`}>
                      {t("Unit")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-28 text-right`}>
                      {t("Price / unit (₹)")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-24 text-right`}>
                      {t("Total (₹)")}
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Remarks")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-12 print:hidden`}>
                      <span className="sr-only">{t("Actions")}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => {
                    const entry = procurementItemById(row.itemId);
                    return (
                      <tr key={row.id}>
                        <td className={`${cellClass} m-cards-hide text-xs text-stone-600`}>
                          {index + 1}
                        </td>
                        <td className={cellClass} data-label={t("Category")}>
                          <span
                            id={`order-${index + 1}-category`}
                            aria-label={`Order row ${index + 1} category`}
                            className="block text-xs text-stone-600"
                          >
                            {entry ? t(entry.category) : t("Auto-filled")}
                          </span>
                        </td>
                        <td className={cellClass} data-label={t("Product")}>
                          <SearchableSelect
                            id={`order-${index + 1}-item`}
                            value={row.itemId}
                            onChange={(value) =>
                              updateRow(row.id, {
                                itemId: value,
                                category: procurementItemById(value)?.category ?? "",
                              })
                            }
                            className={selectClass}
                            aria-label={`Order row ${index + 1} product`}
                            placeholder={t("Search product...")}
                            emptyLabel={t("No matching product")}
                            groups={procurementSearchGroups(lang)}
                          />
                          <PrintValue value={entry ? procurementDisplayName(entry, lang) : ""} />
                        </td>
                        <td className={cellClass} data-label={t("Qty")} data-half>
                          <Input
                            type="number"
                            min={0}
                            value={row.quantity}
                            onChange={(event) =>
                              updateRow(row.id, { quantity: event.target.value })
                            }
                            placeholder={t("Qty")}
                            aria-label={`Order row ${index + 1} quantity`}
                            className={`${rowInputClass} text-right`}
                          />
                          <PrintValue value={row.quantity} className="text-right" />
                        </td>
                        <td
                          className={`${cellClass} text-xs text-stone-600`}
                          data-label={t("Unit")}
                          data-half
                        >
                          {entry ? t(entry.unit) : ""}
                        </td>
                        <td className={cellClass} data-label={t("Price / unit (₹)")} data-half>
                          <Input
                            type="number"
                            min={0}
                            value={row.price}
                            onChange={(event) => updateRow(row.id, { price: event.target.value })}
                            placeholder={t("Price")}
                            aria-label={`Order row ${index + 1} price per unit`}
                            className={`${rowInputClass} text-right`}
                          />
                          <PrintValue value={row.price} className="text-right" />
                        </td>
                        <td
                          className={`${cellClass} text-right text-xs text-stone-800`}
                          data-label={t("Total (₹)")}
                          data-half
                        >
                          {rowTotal(row) || ""}
                        </td>
                        <td className={cellClass} data-label={t("Remarks")}>
                          <Input
                            value={row.remarks}
                            onChange={(event) => updateRow(row.id, { remarks: event.target.value })}
                            placeholder={t("Brand, delivery time...")}
                            aria-label={`Order row ${index + 1} remarks`}
                            className={rowInputClass}
                          />
                          <PrintValue value={row.remarks} />
                        </td>
                        <td className={`${cellClass} m-cards-action print:hidden`}>
                          {rows.length > 1 ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 text-base text-red-700 hover:text-red-800 max-sm:h-10 max-sm:w-10 max-sm:text-xl"
                              aria-label={t("Remove order")}
                              onClick={() => removeRow(row.id)}
                            >
                              ×
                            </Button>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {grandTotal > 0 ? (
              <p className="mt-2 text-right text-sm font-semibold text-stone-800">
                {t("Total")}: ₹{Math.round(grandTotal * 100) / 100}
              </p>
            ) : null}
            <div className={STICKY_ADD_CLASS}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-full border-stone-200 px-3 text-xs bg-white shadow-md max-sm:h-11 max-sm:w-full max-sm:text-sm"
                onClick={addRow}
              >
                {t("+ Add product")}
              </Button>
            </div>
          </div>
        </section>

        <div className="mt-3">
          <Label htmlFor="order-notes" className="text-xs font-medium text-stone-700">
            {t("Note")}
          </Label>
          <Textarea
            id="order-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder={t("Any instruction for the supplier...")}
            className="mt-1.5 min-h-[72px] rounded-xl border-stone-200 bg-stone-50 px-3 py-2 text-sm print:hidden"
          />
          <PrintValue
            value={notes}
            className="min-h-[3rem] rounded border border-stone-400 px-2 py-1"
          />
        </div>

        <ActionBar>
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-full border-stone-200 px-5 text-sm"
            onClick={confirmReset}
          >
            {t("Reset")}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-full border-stone-200 px-5 text-sm"
            onClick={() => {
              setWhatsAppDraft(buildMessage(msgLang));
              setWhatsAppOpen(true);
            }}
          >
            {t("WhatsApp")}
          </Button>
          <Button
            type="button"
            className="h-9 rounded-full bg-amber-400 px-6 text-sm font-semibold text-stone-900 hover:bg-amber-500"
            onClick={() => window.print()}
          >
            {t("Print")}
            <span className="max-sm:hidden">{t(" order")}</span>
          </Button>
        </ActionBar>
      </div>

      <Dialog open={whatsAppOpen} onOpenChange={setWhatsAppOpen}>
        <DialogContent className="p-4 sm:max-w-lg sm:p-6">
          <DialogHeader>
            <DialogTitle>{t("WhatsApp message")}</DialogTitle>
            <DialogDescription>
              {t("Edit if needed, then copy or open WhatsApp.")}
            </DialogDescription>
          </DialogHeader>
          <MessageLangPicker onChange={(mode) => setWhatsAppDraft(buildMessage(mode))} />
          <Textarea
            value={whatsAppDraft}
            onChange={(event) => setWhatsAppDraft(event.target.value)}
            rows={12}
            aria-label={t("WhatsApp message")}
            className="min-h-[11rem] rounded-xl border-stone-200 font-mono text-sm sm:min-h-[16rem]"
          />
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full rounded-full sm:w-auto"
              onClick={() => void copyMessage()}
            >
              {t("Copy")}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full rounded-full sm:w-auto"
              onClick={() =>
                window.open(whatsAppHandoverUrl("", whatsAppDraft), "_blank", "noopener,noreferrer")
              }
            >
              {t("Forward to anyone")}
            </Button>
            <Button
              type="button"
              className="h-9 w-full rounded-full bg-amber-400 font-semibold text-stone-900 hover:bg-amber-500 sm:w-auto"
              onClick={() =>
                window.open(
                  whatsAppHandoverUrl(mobileNo, whatsAppDraft),
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              {t("Open WhatsApp")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
