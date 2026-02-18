import { IBasePage } from "./IBasePage";

export interface IErrorResponse {
    success: boolean;
    result: any;
    message: string;
    pageinfo?:IBasePage
}
