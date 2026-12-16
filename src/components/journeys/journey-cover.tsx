import Image from "next/image";
import type {ThemeId} from "@/lib/types";
import type {JourneySettings} from "@/lib/journeys/types";
import {JourneyArtwork} from "../journey-artwork";
import styles from "./cover.module.css";
type CoverEdition={id:string;themeId:ThemeId;coverId?:string;journey?:JourneySettings};
export function JourneyCover({edition,sizes="(max-width:580px) calc(100vw - 36px), (max-width:1400px) 30vw, 330px",eager=false}:{edition:CoverEdition;sizes?:string;eager?:boolean}){
 const coverId=edition.coverId??edition.journey?.identity.arts.cover;
 return <div className={styles.cover} data-journey-cover>{coverId?<Image unoptimized loading={eager?"eager":"lazy"} src={`/api/jornadas/artes/${encodeURIComponent(coverId)}?edicao=${encodeURIComponent(edition.id)}&w=640`} alt="" width={1200} height={675}/>:<JourneyArtwork theme={edition.themeId} sizes={sizes} eager={eager}/>}</div>;
}
