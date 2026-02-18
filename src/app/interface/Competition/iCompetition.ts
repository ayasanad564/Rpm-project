import { Observable } from "rxjs";
import { ITime } from "./iTimer";

export interface ICompetitions{
    competitionsId: number,
    competitionsName: string,
    competitionsLatName: string,
    competitionsDescription: string,
    startDateTime: Date,
    endDateTime:Date,
    imageUrl: string,
    competitionValue: number,
    notActive: boolean,
    isImageCompleted:boolean;
    competitionsLatDescription?:string;
    permitImageUrl:string;
    timerObserv:Observable<ITime>;
    isTimerEnded:boolean;
    competitionSocialMedia?:boolean
   
}