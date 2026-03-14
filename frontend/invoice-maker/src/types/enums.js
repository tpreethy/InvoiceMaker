// src/types/enums.js

export const InvoiceStatus = {
  Draft: "Draft",
  Sent: "Sent",
  Paid: "Paid",
  Overdue: "Overdue",
  Cancelled: "Cancelled",
};

export const CurrencyCode = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  INR: "INR",
  CAD: "CAD",
  AUD: "AUD",
};

export const TemplateType = {
  Minimal: "Minimal",
  Corporate: "Corporate",
  Modern: "Modern",
  Bold: "Bold",
};

export const TaxType = {
  Percentage: "Percentage",
  Fixed: "Fixed",
};

export const DiscountType = {
  Percentage: "Percentage",
  Fixed: "Fixed",
  None: "None",
};

export const LogoPosition = {
  Left: "Left",
  Center: "Center",
  Right: "Right",
};

export const FontFamily = {
  Inter: "Inter",
  Roboto: "Roboto",
  Poppins: "Poppins",
  Lato: "Lato",
};

export const PaymentMethod = {
  BankTransfer: "BankTransfer",
  CreditCard: "CreditCard",
  PayPal: "PayPal",
  Cheque: "Cheque",
  Cash: "Cash",
  Other: "Other",
};

export const ApiStatus = {
  Idle: "Idle",
  Loading: "Loading",
  Success: "Success",
  Error: "Error",
};