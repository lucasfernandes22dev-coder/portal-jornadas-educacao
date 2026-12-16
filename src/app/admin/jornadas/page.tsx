import { requirePagePermission } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
import { JourneysManager } from "@/components/journeys/journeys-manager";
import {journeySummaries} from "@/server/journey-summaries";
import styles from "@/components/journeys/management.module.css";
export default async function Jornadas(){const account=await requirePagePermission("events:read");return <AccountFrame account={account} title="Gestão de Formações" className={styles.workspace}><JourneysManager initial={journeySummaries(account)}/></AccountFrame>;}
