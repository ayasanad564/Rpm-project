export interface ILastSiteNews {
  lastSiteNewsId: number;
  lastSiteNewsTitle?: string;
  lastSiteNewsLatTitle?: string;
  lastSiteNewsText?: string;
  lastSiteNewsLatText?: string;
  imageUrl?: string;
  active?: boolean;
  dateAndTime?:Date;
}
export interface VLastSiteNews {
  lastSiteNews: ILastSiteNews;
  fileBytes: string[];
}
