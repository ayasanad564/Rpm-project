import { ICompetitions } from "./iCompetition";

export interface IInvoiceCompetitionTransactionsDetails
{
    id: number,
    invoiceCompetitionMasterId:number,
    competitionsId: number,
    quantity: number,
    totalPrice: number,
    initialBookingAmount: number,
    competitions?:ICompetitions

}