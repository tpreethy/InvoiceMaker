import {create} from "zustand";
import {devtools} from "zustand/middleware";
import {
  createDefaultInvoice,
  createDefaultLineItem,
  updateLineItemSubtotal,
  calculateTotals,
} from "../lib/invoiceHelpers";

export const useInvoiceStore  = create(
    devtools(
        (set,get) => ({
            activeInvoice : null,
            isDirty : false,
            isSaving: false
        })
    )
);