export interface IArticle {
  articleId: number;
  articleTitle?: string;
  articleLatTitle?: string;
  articleText?: string;
  articleLatText?: string;
  imageUrl?: string;
  active?: boolean;
  articleUrl?:string;
}
export interface VArticle {
  article: IArticle;
  fileBytes: string[];
}
