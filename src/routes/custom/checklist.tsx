import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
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
import { PLATE_PACKAGES } from "@/lib/pricing";
import { NativeSelect, SearchableSelect, type SearchableGroup } from "@/components/banquet/selects";
import { copyToClipboard } from "@/lib/banquet/clipboard";
import { formatDate } from "@/lib/banquet/common";
import { BANQUET_EVENT_TYPES } from "@/lib/banquet/enquiry";
import {
  procurementDisplayName,
  procurementItemById,
  procurementSearchGroups,
} from "@/lib/banquet/procurement";
import {
  BANQUET_CHECKLIST_CATEGORIES,
  BANQUET_EVENT_TIMES,
  BANQUET_MENU_PACKAGES,
  BANQUET_PAYMENT_MODES,
  BANQUET_PAYMENT_PARTICULARS,
  BANQUET_STAFF_ROLES,
  buildWhatsAppHandoverMessage,
  checklistItemGroups,
  eventTimeBySlug,
  menuPackageBySlug,
  packageRowCount,
  packagedCategories,
  paymentOptionName,
  paymentSummary,
  whatsAppHandoverUrl,
  type ChecklistCategory,
  type Settlement,
  type WhatsAppHandoverDraft,
} from "@/lib/banquet/checklist";
import { MessageLangPicker } from "@/components/banquet/message-lang-picker";
import { searchText, translate, useI18n, type MsgLang } from "@/lib/banquet/i18n";

export const Route = createFileRoute("/custom/checklist")({
  head: () => ({
    meta: [
      { title: "Banquet Checklist — Eternity Banquet" },
      { name: "description", content: "Event day manager handover checklist." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BanquetChecklist,
});

type ItemRow = {
  id: string;
  categorySlug: string;
  item: string;
  requirement: string;
};

type OrderRow = {
  id: string;
  category: string;
  itemId: string;
  quantity: string;
  remarks: string;
};

type EventInfo = {
  clientName: string;
  mobileNo: string;
  eventType: string;
  menuPackage: string;
  eventDate: string;
  eventTime: string;
  guests: string;
};

type StaffRow = { quantity: string; names: string };

type PaymentRow = {
  id: string;
  particular: string;
  amount: string;
  mode: string;
  remarks: string;
};

const EMPTY_EVENT: EventInfo = {
  clientName: "",
  mobileNo: "",
  eventType: "",
  menuPackage: "",
  eventDate: "",
  eventTime: "",
  guests: "",
};

function emptyStaff(): Record<string, StaffRow> {
  return Object.fromEntries(
    BANQUET_STAFF_ROLES.map((role) => [role.slug, { quantity: "", names: "" }]),
  );
}

const DECORATION_PLACEHOLDER = `Enter decoration requirements...
Example:
• Stage backdrop
• Welcome board
• Floral decoration
• Table centrepieces
• Entrance decoration
• Balloon decoration
• LED / name board
• Lighting
• Photo booth
• Any special client requirement`;

const INSTRUCTION_PLACEHOLDER = `Enter instructions...
Example:
• Jain / special meal
• Timing for cake cutting
• Guest of honour arrival
• Any client-specific instruction`;

const DECORATION_PLACEHOLDER_HI = `सजावट की ज़रूरतें लिखें...
उदाहरण:
• स्टेज बैकड्रॉप
• वेलकम बोर्ड
• फूलों की सजावट
• टेबल सेंटरपीस
• एंट्रेंस सजावट
• बैलून सजावट
• LED / नेम बोर्ड
• लाइटिंग
• फोटो बूथ
• ग्राहक की कोई खास ज़रूरत`;

const INSTRUCTION_PLACEHOLDER_HI = `निर्देश लिखें...
उदाहरण:
• जैन / खास भोजन
• केक काटने का समय
• मुख्य अतिथि के आने का समय
• ग्राहक का कोई खास निर्देश`;

const inputClass =
  "h-10 rounded-lg border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:ring-amber-400 print:hidden";
const rowInputClass =
  "h-9 rounded-md border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:ring-amber-400 print:hidden";
const selectClass =
  "h-9 rounded-md border-stone-200 bg-white px-2.5 py-1 text-sm text-stone-800 print:hidden";
/** Header fields print on a rule so blank ones can be filled in by hand. */
const printFieldClass = "border-b border-stone-400 pb-0.5";
const cellClass = "border border-amber-100 p-1.5 align-middle print:border-black";
const headCellClass =
  "border border-amber-100 bg-stone-50 px-2 py-1.5 text-left text-xs font-semibold text-amber-800 print:border-black print:bg-white";

let nextRowId = 0;

function emptyRow(categorySlug = ""): ItemRow {
  nextRowId += 1;
  return {
    id: `row-${nextRowId}`,
    categorySlug,
    item: "",
    requirement: "",
  };
}

function initialRows(): ItemRow[] {
  return [emptyRow()];
}

function emptyPaymentRow(): PaymentRow {
  nextRowId += 1;
  return {
    id: `pay-${nextRowId}`,
    particular: "",
    amount: "",
    mode: "",
    remarks: "",
  };
}

function initialPayments(): PaymentRow[] {
  return [emptyPaymentRow()];
}

function emptyOrderRow(): OrderRow {
  nextRowId += 1;
  return { id: `order-${nextRowId}`, category: "", itemId: "", quantity: "", remarks: "" };
}

function rowHasContent(row: ItemRow): boolean {
  return Boolean(row.categorySlug || row.item || row.requirement);
}

/**
 * Keep filled (and extra) rows when the menu package changes.
 * Only adds blank packaged rows that the new package still needs.
 */
function rowsForPackage(packageSlug: string, existing: readonly ItemRow[]): ItemRow[] {
  const itemsPerCategory = menuPackageBySlug(packageSlug)?.itemsPerCategory ?? 0;
  const kept = existing.filter(rowHasContent);

  if (itemsPerCategory < 1) return kept.length > 0 ? [...kept] : initialRows();

  const packagedSlugs = new Set(packagedCategories().map((category) => category.slug));
  const extras = kept.filter((row) => !packagedSlugs.has(row.categorySlug));
  const byCategory = new Map<string, ItemRow[]>();
  for (const row of kept) {
    if (!packagedSlugs.has(row.categorySlug)) continue;
    const current = byCategory.get(row.categorySlug) ?? [];
    current.push(row);
    byCategory.set(row.categorySlug, current);
  }

  const packaged = packagedCategories().flatMap((category) => {
    const current = byCategory.get(category.slug) ?? [];
    const missing = Math.max(0, packageRowCount(category, itemsPerCategory) - current.length);
    return [...current, ...Array.from({ length: missing }, () => emptyRow(category.slug))];
  });

  return extras.length > 0 ? [...packaged, ...extras] : packaged;
}

/** Menu items of a category as search groups; items already used in that category are disabled. */
function itemSearchGroups(
  category: ChecklistCategory,
  usedItems: ReadonlySet<string>,
  lang: MsgLang,
): SearchableGroup[] {
  return checklistItemGroups(category).map((group) => ({
    name: translate(group.name, lang),
    options: group.items.map((item) => ({
      value: item,
      label: translate(item, lang),
      search: searchText(item),
      disabled: usedItems.has(item),
    })),
  }));
}

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-xs font-medium leading-none text-stone-700">
        {label}
      </Label>
      <div className="mt-1.5 print:mt-0.5">{children}</div>
    </div>
  );
}

/** Printed sheet shows the entered value as text; the control itself is screen-only. */
function PrintValue({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`hidden whitespace-pre-wrap print:block ${className}`}>
      {value || "\u00A0"}
    </span>
  );
}

function NotesSection({
  id,
  title,
  value,
  onChange,
  placeholder,
  hint,
}: {
  id: string;
  title: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  hint: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="flex min-w-0 flex-col rounded-lg border border-amber-100 bg-stone-50/70 p-3 print:border-black print:bg-white print:shadow-none"
    >
      <h2 id={`${id}-heading`} className="mb-2 font-display text-sm font-semibold text-amber-800">
        {title}
      </h2>
      <Textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={10}
        aria-label={title}
        className="min-h-[12rem] flex-1 rounded-xl border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 print:hidden"
      />
      <PrintValue
        value={value}
        className="min-h-[6rem] rounded border border-stone-400 px-2 py-1"
      />
      <p className="mt-1.5 text-xs text-stone-500 print:hidden">{hint}</p>
    </section>
  );
}

function BanquetChecklist() {
  const { t, lang, msgLang } = useI18n();
  const [eventInfo, setEventInfo] = useState<EventInfo>(EMPTY_EVENT);
  const [rows, setRows] = useState<ItemRow[]>(initialRows);
  const [staff, setStaff] = useState<Record<string, StaffRow>>(emptyStaff);
  const [decoration, setDecoration] = useState("");
  const [payments, setPayments] = useState<PaymentRow[]>(initialPayments);
  const [settlement, setSettlement] = useState<Settlement>({
    totalAmount: "",
    discountValue: "",
    discountType: "amount",
    adjustment: "",
    extraPlates: "",
    extraRate: "",
  });
  const [orders, setOrders] = useState<OrderRow[]>(() => [emptyOrderRow()]);
  const [instruction, setInstruction] = useState("");
  const [remarks, setRemarks] = useState("");
  const [signature, setSignature] = useState("");
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppDraft, setWhatsAppDraft] = useState("");

  const setEvent = (key: keyof EventInfo, value: string) => {
    setEventInfo((current) => ({ ...current, [key]: value }));
  };

  const setStaffField = (slug: string, patch: Partial<StaffRow>) => {
    setStaff((current) => ({
      ...current,
      [slug]: { ...(current[slug] ?? { quantity: "", names: "" }), ...patch },
    }));
  };

  const updateRow = (id: string, patch: Partial<Omit<ItemRow, "id">>) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const selectCategory = (id: string, categorySlug: string) => {
    updateRow(id, { categorySlug, item: "" });
  };

  const selectMenuPackage = (packageSlug: string) => {
    setEvent("menuPackage", packageSlug);
    setRows((current) => rowsForPackage(packageSlug, current));
  };

  const addItem = () => {
    setRows((current) => [...current, emptyRow()]);
  };

  const removeItem = (id: string) => {
    setRows((current) => (current.length <= 1 ? current : current.filter((row) => row.id !== id)));
  };

  const packageRate =
    PLATE_PACKAGES.find((p) => p.name === menuPackageBySlug(eventInfo.menuPackage)?.name)
      ?.basePrice ?? 0;
  // Extra plates are priced at the chosen menu package unless a rate is typed.
  const effective = { ...settlement, extraRate: settlement.extraRate || String(packageRate || "") };
  const summary = paymentSummary(effective, payments);
  const setSettle = (patch: Partial<Settlement>) => setSettlement((s) => ({ ...s, ...patch }));

  const updatePayment = (id: string, patch: Partial<Omit<PaymentRow, "id">>) => {
    setPayments((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const addPayment = () => {
    setPayments((current) => [...current, emptyPaymentRow()]);
  };

  const removePayment = (id: string) => {
    setPayments((current) =>
      current.length <= 1 ? current : current.filter((row) => row.id !== id),
    );
  };

  const updateOrder = (id: string, patch: Partial<Omit<OrderRow, "id">>) => {
    setOrders((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const addOrder = () => {
    setOrders((current) => [...current, emptyOrderRow()]);
  };

  const removeOrder = (id: string) => {
    setOrders((current) =>
      current.length <= 1 ? current : current.filter((row) => row.id !== id),
    );
  };

  const resetState = () => {
    setEventInfo(EMPTY_EVENT);
    setRows(initialRows());
    setStaff(emptyStaff());
    setDecoration("");
    setPayments(initialPayments());
    setOrders([emptyOrderRow()]);
    setInstruction("");
    setRemarks("");
    setSignature("");
  };

  const categoryBySlug = new Map(
    BANQUET_CHECKLIST_CATEGORIES.map((category) => [category.slug, category] as const),
  );

  const rowsInCategory = (slug: string) => rows.filter((row) => row.categorySlug === slug);

  const handoverDraft = (mode: MsgLang): WhatsAppHandoverDraft => ({
    clientName: eventInfo.clientName,
    mobileNo: eventInfo.mobileNo,
    eventType: eventInfo.eventType,
    menuPackage: menuPackageBySlug(eventInfo.menuPackage)?.name ?? "",
    eventDate: eventInfo.eventDate ? formatDate(eventInfo.eventDate, mode === "hi") : "",
    eventTime: eventTimeBySlug(eventInfo.eventTime)?.name ?? "",
    guests: eventInfo.guests,
    menu: rows.map((row) => ({
      category: categoryBySlug.get(row.categorySlug)?.name ?? "",
      item: row.item,
      requirement: row.requirement,
    })),
    decoration,
    settlement: effective,
    payments: payments.map((row) => ({
      particular: paymentOptionName(BANQUET_PAYMENT_PARTICULARS, row.particular),
      amount: row.amount,
      mode: paymentOptionName(BANQUET_PAYMENT_MODES, row.mode),
      remarks: row.remarks,
    })),
    staff: BANQUET_STAFF_ROLES.map((role) => ({
      role: role.name,
      quantity: staff[role.slug]?.quantity ?? "",
      names: staff[role.slug]?.names ?? "",
    })),
    orders: orders.map((row) => {
      const entry = procurementItemById(row.itemId);
      return {
        category: row.category,
        item: entry ? procurementDisplayName(entry, mode) : "",
        quantity: row.quantity,
        unit: entry?.unit ?? "",
        remarks: row.remarks,
      };
    }),
    instruction,
    remarks,
  });

  const openWhatsAppMessage = () => {
    setWhatsAppDraft(buildWhatsAppHandoverMessage(handoverDraft(msgLang), msgLang));
    setWhatsAppOpen(true);
  };

  const copyWhatsAppMessage = async () => {
    const ok = await copyToClipboard(whatsAppDraft);
    if (!ok) {
      toast.error(t("Unable to copy message"));
      return;
    }
    toast.success(t("Message copied"));
  };

  const sendWhatsAppMessage = () => {
    window.open(
      whatsAppHandoverUrl(eventInfo.mobileNo, whatsAppDraft),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const confirmReset = () => {
    toast(t("Reset the complete checklist?"), {
      action: {
        label: t("Reset"),
        onClick: () => {
          resetState();
          toast.success(t("Checklist reset"));
        },
      },
      cancel: { label: t("Cancel"), onClick: () => undefined },
    });
  };

  return (
    <AppShell title="Event Checklist" className="banquet-checklist">
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_16px_48px_-24px_rgba(120,90,40,0.35)] sm:p-6 print:max-w-none print:rounded-none print:border-black print:p-0 print:shadow-none max-sm:rounded-none max-sm:border-0 max-sm:pb-0 max-sm:shadow-none">
        <h1 className="font-display text-xl font-semibold tracking-tight text-amber-700 sm:text-2xl">
          {t("Event Day Manager – Final Handover Checklist")}
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          {t("Final checklist to be handed over to the Event Day Manager")}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
          <Field id="client-name" label={t("Client Name")}>
            <Input
              id="client-name"
              value={eventInfo.clientName}
              onChange={(event) => setEvent("clientName", event.target.value)}
              placeholder={t("Client name")}
              className={inputClass}
            />
            <PrintValue value={eventInfo.clientName} className={printFieldClass} />
          </Field>
          <Field id="mobile-no" label={t("Mobile No.")}>
            <Input
              id="mobile-no"
              type="tel"
              value={eventInfo.mobileNo}
              onChange={(event) => setEvent("mobileNo", event.target.value)}
              placeholder={t("Mobile no.")}
              className={inputClass}
            />
            <PrintValue value={eventInfo.mobileNo} className={printFieldClass} />
          </Field>
          <Field id="menu-package" label={t("Menu")}>
            <NativeSelect
              id="menu-package"
              value={eventInfo.menuPackage}
              onChange={selectMenuPackage}
              className={inputClass}
            >
              <option value="">{t("Select menu...")}</option>
              {BANQUET_MENU_PACKAGES.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {t(option.name)}
                </option>
              ))}
            </NativeSelect>
            <PrintValue
              value={t(menuPackageBySlug(eventInfo.menuPackage)?.name ?? "")}
              className={printFieldClass}
            />
          </Field>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-4 print:grid-cols-4">
          <Field id="event-type" label={t("Event Type")} className="min-w-0">
            <NativeSelect
              id="event-type"
              value={eventInfo.eventType}
              onChange={(value) => setEvent("eventType", value)}
              className={`${inputClass} min-w-0`}
            >
              <option value="">{t("Select event...")}</option>
              {BANQUET_EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {t(type)}
                </option>
              ))}
            </NativeSelect>
            <PrintValue value={eventInfo.eventType} className={printFieldClass} />
          </Field>
          <Field id="event-date" label={t("Event Date")} className="min-w-0">
            <Input
              id="event-date"
              type="date"
              value={eventInfo.eventDate}
              onChange={(event) => setEvent("eventDate", event.target.value)}
              className={inputClass}
            />
            <PrintValue
              value={eventInfo.eventDate ? formatDate(eventInfo.eventDate) : ""}
              className={printFieldClass}
            />
          </Field>
          <Field id="event-time" label={t("Event Time")} className="min-w-0">
            <NativeSelect
              id="event-time"
              value={eventInfo.eventTime}
              onChange={(value) => setEvent("eventTime", value)}
              className={`${inputClass} min-w-0`}
            >
              <option value="">{t("Select time...")}</option>
              {BANQUET_EVENT_TIMES.map((slot) => (
                <option key={slot.slug} value={slot.slug}>
                  {t(slot.name)}
                </option>
              ))}
            </NativeSelect>
            <PrintValue
              value={t(eventTimeBySlug(eventInfo.eventTime)?.name ?? "")}
              className={printFieldClass}
            />
          </Field>
          <Field id="expected-guests" label={t("No. of Guests")} className="min-w-0">
            <Input
              id="expected-guests"
              type="number"
              min={1}
              value={eventInfo.guests}
              onChange={(event) => setEvent("guests", event.target.value)}
              placeholder={t("Guests")}
              className={inputClass}
            />
            <PrintValue value={eventInfo.guests} className={printFieldClass} />
          </Field>
        </div>

        <section
          aria-labelledby="menu-heading"
          className="mt-4 rounded-lg border border-amber-100 bg-stone-50/70 p-3 print:border-black print:bg-white print:shadow-none"
        >
          <h2 id="menu-heading" className="font-display text-sm font-semibold text-amber-800">
            {t("Menu Selection")}
          </h2>
          <div>
            <div className="mt-2 overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[40rem] m-cards border-collapse text-sm print:min-w-0">
                <thead>
                  <tr>
                    <th scope="col" className={headCellClass}>
                      {t("Category")}
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Item")}
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Things Required")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-12 print:hidden`}>
                      <span className="sr-only">{t("Actions")}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => {
                    const category = row.categorySlug
                      ? categoryBySlug.get(row.categorySlug)
                      : undefined;
                    const usedItems = new Set(
                      rowsInCategory(row.categorySlug)
                        .filter((other) => other.id !== row.id && other.item)
                        .map((other) => other.item),
                    );
                    return (
                      <tr key={row.id}>
                        <td className={cellClass} data-label={t("Category")}>
                          <NativeSelect
                            id={`row-${index + 1}-category`}
                            value={row.categorySlug}
                            onChange={(value) => selectCategory(row.id, value)}
                            className={selectClass}
                            aria-label={`Row ${index + 1} category`}
                          >
                            <option value="">{t("Select category...")}</option>
                            {BANQUET_CHECKLIST_CATEGORIES.map((option) => (
                              <option key={option.slug} value={option.slug}>
                                {t(option.name)}
                              </option>
                            ))}
                          </NativeSelect>
                          <PrintValue value={t(category?.name ?? "")} />
                        </td>
                        <td className={cellClass} data-label={t("Item")}>
                          <SearchableSelect
                            id={`row-${index + 1}-item`}
                            value={row.item}
                            onChange={(value) => updateRow(row.id, { item: value })}
                            className={selectClass}
                            aria-label={`Row ${index + 1} item`}
                            disabled={!category}
                            placeholder={
                              category ? t("Search item...") : t("Select category first")
                            }
                            emptyLabel={t("No matching item")}
                            groups={category ? itemSearchGroups(category, usedItems, lang) : []}
                          />
                          <PrintValue value={row.item} />
                        </td>
                        <td className={cellClass} data-label={t("Things Required")}>
                          <Input
                            id={`row-${index + 1}-req`}
                            value={row.requirement}
                            onChange={(event) =>
                              updateRow(row.id, { requirement: event.target.value })
                            }
                            placeholder={t("Things required")}
                            aria-label={`Row ${index + 1} things required`}
                            className={rowInputClass}
                          />
                          <PrintValue value={row.requirement} />
                        </td>
                        <td className={`${cellClass} m-cards-action print:hidden`}>
                          {rows.length > 1 ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 text-base text-red-700 hover:text-red-800 max-sm:h-10 max-sm:w-10 max-sm:text-xl"
                              aria-label={t("Remove item")}
                              onClick={() => removeItem(row.id)}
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

            <div className={STICKY_ADD_CLASS}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-full border-stone-200 px-3 text-xs bg-white shadow-md max-sm:h-11 max-sm:w-full max-sm:text-sm"
                onClick={addItem}
              >
                {t("+ Add item")}
              </Button>
            </div>
          </div>
        </section>

        <div className="mt-3 grid items-stretch gap-3 md:grid-cols-2 print:grid-cols-2">
          <NotesSection
            id="decoration"
            title={t("Decoration")}
            value={decoration}
            onChange={setDecoration}
            placeholder={lang === "hi" ? DECORATION_PLACEHOLDER_HI : DECORATION_PLACEHOLDER}
            hint={t(
              "Enter all decoration requirements, materials, quantities and special instructions.",
            )}
          />
          <NotesSection
            id="instruction"
            title={t("Instruction")}
            value={instruction}
            onChange={setInstruction}
            placeholder={lang === "hi" ? INSTRUCTION_PLACEHOLDER_HI : INSTRUCTION_PLACEHOLDER}
            hint={t("Enter event-day instructions for the manager and kitchen.")}
          />
        </div>

        <section
          aria-labelledby="payment-heading"
          className="mt-3 rounded-lg border border-amber-100 bg-stone-50/70 p-3 print:border-black print:bg-white print:shadow-none"
        >
          <h2 id="payment-heading" className="font-display text-sm font-semibold text-amber-800">
            {t("Payment")}
          </h2>
          <div>
            <div className="mt-2 overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[40rem] m-cards border-collapse text-sm print:min-w-0">
                <thead>
                  <tr>
                    <th scope="col" className={headCellClass}>
                      {t("Particular")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-28`}>
                      {t("Amount")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-36`}>
                      {t("Mode")}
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
                  {payments.map((row, index) => (
                    <tr key={row.id}>
                      <td className={cellClass} data-label={t("Particular")}>
                        <NativeSelect
                          id={`pay-${index + 1}-particular`}
                          value={row.particular}
                          onChange={(value) => updatePayment(row.id, { particular: value })}
                          className={selectClass}
                          aria-label={`Payment row ${index + 1} particular`}
                        >
                          <option value="">{t("Select particular...")}</option>
                          {BANQUET_PAYMENT_PARTICULARS.map((option) => (
                            <option key={option.slug} value={option.slug}>
                              {t(option.name)}
                            </option>
                          ))}
                        </NativeSelect>
                        <PrintValue
                          value={paymentOptionName(BANQUET_PAYMENT_PARTICULARS, row.particular)}
                        />
                      </td>
                      <td className={cellClass} data-label={t("Amount")} data-half>
                        <Input
                          id={`pay-${index + 1}-amount`}
                          type="number"
                          min={0}
                          value={row.amount}
                          onChange={(event) =>
                            updatePayment(row.id, { amount: event.target.value })
                          }
                          placeholder={t("Amount")}
                          aria-label={`Payment row ${index + 1} amount`}
                          className={`${rowInputClass} text-right`}
                        />
                        <PrintValue value={row.amount} className="text-right" />
                      </td>
                      <td className={cellClass} data-label={t("Mode")} data-half>
                        <NativeSelect
                          id={`pay-${index + 1}-mode`}
                          value={row.mode}
                          onChange={(value) => updatePayment(row.id, { mode: value })}
                          className={selectClass}
                          aria-label={`Payment row ${index + 1} mode`}
                        >
                          <option value="">{t("Select mode...")}</option>
                          {BANQUET_PAYMENT_MODES.map((option) => (
                            <option key={option.slug} value={option.slug}>
                              {t(option.name)}
                            </option>
                          ))}
                        </NativeSelect>
                        <PrintValue value={paymentOptionName(BANQUET_PAYMENT_MODES, row.mode)} />
                      </td>
                      <td className={cellClass} data-label={t("Remarks")}>
                        <Input
                          id={`pay-${index + 1}-remarks`}
                          value={row.remarks}
                          onChange={(event) =>
                            updatePayment(row.id, { remarks: event.target.value })
                          }
                          placeholder={t("Remarks")}
                          aria-label={`Payment row ${index + 1} remarks`}
                          className={rowInputClass}
                        />
                        <PrintValue value={row.remarks} />
                      </td>
                      <td className={`${cellClass} m-cards-action print:hidden`}>
                        {payments.length > 1 ? (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 text-base text-red-700 hover:text-red-800 max-sm:h-10 max-sm:w-10 max-sm:text-xl"
                            aria-label={t("Remove payment")}
                            onClick={() => removePayment(row.id)}
                          >
                            ×
                          </Button>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={STICKY_ADD_CLASS}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-full border-stone-200 px-3 text-xs bg-white shadow-md max-sm:h-11 max-sm:w-full max-sm:text-sm"
                onClick={addPayment}
              >
                {t("+ Add payment")}
              </Button>
            </div>
            <div className="mt-3 grid gap-1 text-sm sm:max-w-sm sm:ml-auto">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{t("Extra Plates")}</span>
                <span className="flex gap-1 print:hidden">
                  <Input
                    id="extra-plates"
                    type="number"
                    min={0}
                    value={settlement.extraPlates}
                    onChange={(event) => setSettle({ extraPlates: event.target.value })}
                    placeholder={t("Extra Plates")}
                    aria-label={t("Extra Plates")}
                    className={`${rowInputClass} w-20 text-right`}
                  />
                  <Input
                    id="extra-rate"
                    type="number"
                    min={0}
                    value={settlement.extraRate}
                    onChange={(event) => setSettle({ extraRate: event.target.value })}
                    placeholder={packageRate ? String(packageRate) : t("Rate per plate")}
                    aria-label={t("Rate per plate")}
                    className={`${rowInputClass} w-20 text-right`}
                  />
                </span>
                <span className="hidden print:inline">
                  {effective.extraPlates || 0} × ₹{effective.extraRate || 0} = ₹{summary.extra}
                </span>
              </div>
              {Number(settlement.extraPlates) > 0 ? (
                <div className="flex justify-between text-xs text-stone-600 print:text-black">
                  <span>{t("Total plates")}</span>
                  <span>{(Number(eventInfo.guests) || 0) + Number(settlement.extraPlates)}</span>
                </div>
              ) : null}
              <label className="flex items-center justify-between gap-3">
                <span className="font-medium">{t("Total Amount")}</span>
                <Input
                  id="total-amount"
                  type="number"
                  min={0}
                  value={settlement.totalAmount}
                  onChange={(event) => setSettle({ totalAmount: event.target.value })}
                  placeholder={t("Total Amount")}
                  className={`${rowInputClass} w-32 text-right`}
                />
                <span className="hidden print:inline">₹{summary.total}</span>
              </label>
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{t("Discount")}</span>
                <span className="flex gap-1 print:hidden">
                  <Input
                    id="discount-value"
                    type="number"
                    min={0}
                    value={settlement.discountValue}
                    onChange={(event) => setSettle({ discountValue: event.target.value })}
                    placeholder={t("Discount")}
                    aria-label={t("Discount")}
                    className={`${rowInputClass} w-20 text-right`}
                  />
                  <NativeSelect
                    id="discount-type"
                    value={settlement.discountType}
                    onChange={(value) =>
                      setSettle({ discountType: value as Settlement["discountType"] })
                    }
                    className={`${selectClass} w-16`}
                    aria-label={t("Discount type")}
                  >
                    <option value="amount">₹</option>
                    <option value="percent">%</option>
                  </NativeSelect>
                </span>
                <span className="hidden print:inline">
                  {settlement.discountType === "percent" && settlement.discountValue
                    ? `${settlement.discountValue}% = `
                    : ""}
                  ₹{summary.discount}
                </span>
              </div>
              <label className="flex items-center justify-between gap-3">
                <span className="font-medium">{t("Adjustment")}</span>
                <Input
                  id="adjustment"
                  type="number"
                  min={0}
                  value={settlement.adjustment}
                  onChange={(event) => setSettle({ adjustment: event.target.value })}
                  placeholder={t("Final settlement")}
                  className={`${rowInputClass} w-32 text-right`}
                />
                <span className="hidden print:inline">₹{summary.adjustment}</span>
              </label>
              <div className="flex justify-between">
                <span>{t("Paid")}</span>
                <span>₹{summary.paid}</span>
              </div>
              <div className="flex justify-between font-semibold text-amber-800 print:text-black">
                <span>{t("Balance Due")}</span>
                <span>₹{summary.balance}</span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="staff-heading"
          className="mt-3 rounded-lg border border-amber-100 bg-stone-50/70 p-3 print:border-black print:bg-white print:shadow-none"
        >
          <h2 id="staff-heading" className="font-display text-sm font-semibold text-amber-800">
            {t("Staff")}
          </h2>
          <div className="mt-2 overflow-x-auto print:overflow-visible">
            <table className="w-full min-w-[40rem] m-cards border-collapse text-sm print:min-w-0">
              <thead>
                <tr>
                  <th scope="col" className={headCellClass}>
                    {t("Role")}
                  </th>
                  <th scope="col" className={`${headCellClass} w-20 text-center`}>
                    {t("Qty")}
                  </th>
                  <th scope="col" className={headCellClass}>
                    {t("Names")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {BANQUET_STAFF_ROLES.map((role, index) => {
                  const row = staff[role.slug] ?? { quantity: "", names: "" };
                  return (
                    <tr key={role.slug}>
                      <td className={cellClass} data-label={t("Role")}>
                        <NativeSelect
                          id={`staff-${index + 1}-role`}
                          value={role.slug}
                          onChange={() => undefined}
                          className={`${selectClass} disabled:cursor-default disabled:opacity-100`}
                          aria-label={`Staff row ${index + 1} role`}
                          disabled
                        >
                          {BANQUET_STAFF_ROLES.map((option) => (
                            <option key={option.slug} value={option.slug}>
                              {t(option.name)}
                            </option>
                          ))}
                        </NativeSelect>
                        <PrintValue value={t(role.name)} />
                      </td>
                      <td className={cellClass} data-label={t("Qty")} data-half>
                        <Input
                          id={`${role.slug}-quantity`}
                          type="number"
                          min={0}
                          value={row.quantity}
                          onChange={(event) =>
                            setStaffField(role.slug, { quantity: event.target.value })
                          }
                          placeholder={t("Qty")}
                          aria-label={`${t(role.name)} ${t("Qty")}`}
                          className={`${rowInputClass} text-center`}
                        />
                        <PrintValue value={row.quantity} className="text-center" />
                      </td>
                      <td className={cellClass} data-label={t("Names")} data-half>
                        <Input
                          id={`${role.slug}-names`}
                          value={row.names}
                          onChange={(event) =>
                            setStaffField(role.slug, { names: event.target.value })
                          }
                          placeholder={t("Assigned names")}
                          aria-label={`${t(role.name)} ${t("Names")}`}
                          className={rowInputClass}
                        />
                        <PrintValue value={row.names} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section
          aria-labelledby="order-heading"
          className="mt-3 rounded-lg border border-amber-100 bg-stone-50/70 p-3 print:border-black print:bg-white print:shadow-none"
        >
          <h2 id="order-heading" className="font-display text-sm font-semibold text-amber-800">
            {t("Order Products")}
          </h2>
          <div>
            <div className="mt-2 overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[40rem] m-cards border-collapse text-sm print:min-w-0">
                <thead>
                  <tr>
                    <th scope="col" className={headCellClass}>
                      {t("Category")}
                    </th>
                    <th scope="col" className={headCellClass}>
                      {t("Product")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-28`}>
                      {t("Qty")}
                    </th>
                    <th scope="col" className={`${headCellClass} w-16`}>
                      {t("Unit")}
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
                  {orders.map((row, index) => {
                    const entry = procurementItemById(row.itemId);
                    return (
                      <tr key={row.id}>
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
                              updateOrder(row.id, {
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
                            id={`order-${index + 1}-quantity`}
                            type="number"
                            min={0}
                            value={row.quantity}
                            onChange={(event) =>
                              updateOrder(row.id, { quantity: event.target.value })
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
                          {entry?.unit ?? ""}
                        </td>
                        <td className={cellClass} data-label={t("Remarks")}>
                          <Input
                            id={`order-${index + 1}-remarks`}
                            value={row.remarks}
                            onChange={(event) =>
                              updateOrder(row.id, { remarks: event.target.value })
                            }
                            placeholder={t("Brand, delivery time...")}
                            aria-label={`Order row ${index + 1} remarks`}
                            className={rowInputClass}
                          />
                          <PrintValue value={row.remarks} />
                        </td>
                        <td className={`${cellClass} m-cards-action print:hidden`}>
                          {orders.length > 1 ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 text-base text-red-700 hover:text-red-800 max-sm:h-10 max-sm:w-10 max-sm:text-xl"
                              aria-label={t("Remove order")}
                              onClick={() => removeOrder(row.id)}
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
            <div className={STICKY_ADD_CLASS}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 rounded-full border-stone-200 px-3 text-xs bg-white shadow-md max-sm:h-11 max-sm:w-full max-sm:text-sm"
                onClick={addOrder}
              >
                {t("+ Add product")}
              </Button>
            </div>
          </div>
        </section>

        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Field id="manager-remarks" label={t("Manager remarks")}>
            <Textarea
              id="manager-remarks"
              value={remarks}
              onChange={(event) => setRemarks(event.target.value)}
              placeholder={t("Special instructions, pending items, client requirements...")}
              className="min-h-[72px] rounded-xl border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 print:hidden"
            />
            <PrintValue
              value={remarks}
              className="min-h-[3rem] rounded border border-stone-400 px-2 py-1"
            />
          </Field>
          <Field id="manager-signature" label={t("Manager signature")}>
            <Input
              id="manager-signature"
              value={signature}
              onChange={(event) => setSignature(event.target.value)}
              placeholder={t("Signature")}
              className={inputClass}
            />
            <PrintValue value={signature} className="min-h-[2.5rem] border-b border-stone-400" />
          </Field>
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
            onClick={openWhatsAppMessage}
          >
            {t("WhatsApp")}
          </Button>
          <Button
            type="button"
            className="h-9 rounded-full bg-amber-400 px-6 text-sm font-semibold text-stone-900 hover:bg-amber-500"
            onClick={() => window.print()}
          >
            {t("Print")}
            <span className="max-sm:hidden">{t(" checklist")}</span>
          </Button>
        </ActionBar>
      </div>

      <Dialog open={whatsAppOpen} onOpenChange={setWhatsAppOpen}>
        <DialogContent className="p-4 sm:max-w-lg sm:p-6">
          <DialogHeader>
            <DialogTitle>{t("WhatsApp message")}</DialogTitle>
            <DialogDescription>
              {t(
                "Short handover text from this checklist. Edit if needed, then copy or open WhatsApp.",
              )}
            </DialogDescription>
          </DialogHeader>
          <MessageLangPicker
            onChange={(mode) =>
              setWhatsAppDraft(buildWhatsAppHandoverMessage(handoverDraft(mode), mode))
            }
          />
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
              onClick={() => void copyWhatsAppMessage()}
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
              onClick={sendWhatsAppMessage}
            >
              {t("Open WhatsApp")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
