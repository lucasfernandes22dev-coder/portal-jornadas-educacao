import type {ThemeId} from "../types";
import type {Palette,Publication} from "./types";
export type JourneySummary={
  id:string;title:string;name:string;themeId:ThemeId;year:number;publication:Publication;
  registrationStatus:string;activeRegistrations:number;capacity:number;revision:number;
  coverId?:string;palette:Palette;canDelete:boolean;canUnpublish:boolean;
};
