function createDefaultLineItem(){
   return {
        id : crypto.randomUUID(),
        description: "",
        quantity: 1,
        unitPrice: 0,
        subtotal: 0
    }
}

function updateLineItemSubtotal(item){
    let newSubtotal = item.quantity * item.unitPrice
    return {...item, subtotal:newSubtotal}
}

function calculateTotals(lineItems, taxRate,discountValue){
    const subtotal = lineItems.reduce((acc,item) => acc + item.subtotal, 0);
    const taxAmount = subtotal * (taxRate/100);
    const discountAmount  = subtotal * (discountValue/100)

    return {
        subtotal,
        taxAmount,
        discountAmount,
        total: subtotal + taxAmount - discountAmount
    }
}

function createDefaultInvoice(invoiceNumber){
    return{
        id: crypto.randomUUID(),
        invoiceNumber: invoiceNumber,
        client: {
            name: "", 
            email: "", 
            phone: "",
            address: { street: "", city: "", state: "", zipCode: "", country: "" }
        },
        lineItems: [ createDefaultLineItem() ], 
        totals: {
            subtotal: 0, 
            taxRate: 0, 
            taxAmount: 0,
            discountValue: 0, 
            discountAmount: 0, 
            total: 0
        },
        status: "Draft",
        dates: {
            issueDate: new Date().toISOString().split("T")[0],
            dueDate: ""
        },
        notes: { customerNote: "", paymentTerms: "" }
    }
}

export {
    createDefaultLineItem,
    updateLineItemSubtotal,
    calculateTotals,
    createDefaultInvoice
}