import { IBranch } from "./ibranch";

export interface ICompany {
  companyId: number;
  companyAraName?: string;
  companyLatName?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  whatsappNo?: string;
  snapchatUrl?: string;
  taxFileNumber?: string;
  taxRegistration?: string;
  commercialRegistration?: string;
  iBranch?:IBranch[];
}
