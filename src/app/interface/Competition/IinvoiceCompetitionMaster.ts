import { IInvoiceCompetitionTransactionsDetails } from "./iinvoiceCompetitionTransactionsDetails";

export interface IInvoiceCompetitionMaster{
  
        invoiceCompetitionMasterId: number,
        custId: string,
        invoiceTotalPrice: number,
        invoiceId: number,
        isDirectPayment: boolean,
        paymentURL: string,
        customerReference: string,
        userDefinedField: string,
        recurringId: string,
        invoiceCompetitionTransactionsDetails:IInvoiceCompetitionTransactionsDetails[]

      }
