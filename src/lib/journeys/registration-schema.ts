import {z} from "zod";
import {institutionalFields,type InstitutionalField} from "./registration-config";
const keySchema=z.enum(Object.keys(institutionalFields) as [InstitutionalField,...InstitutionalField[]]);
const opaqueId=z.string().min(1).max(100).regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/).refine(value=>!["constructor","prototype"].includes(value));
const questionSchema=z.object({id:opaqueId,title:z.string().max(200),instruction:z.string().max(1000),type:z.enum(["short","long","number","single","checkbox","boolean"]),required:z.boolean(),active:z.boolean(),options:z.array(z.object({id:opaqueId,label:z.string().max(200)})).max(30)});
export const registrationConfigSchema=z.object({version:z.number().int().min(0),fields:z.partialRecord(keySchema,z.object({visible:z.boolean(),required:z.boolean()})),questions:z.array(questionSchema).max(30),rules:z.string().max(4000),instructions:z.string().max(4000),confirmation:z.string().max(4000)});
export const answerValuesSchema=z.record(z.string().min(1).max(100),z.union([z.string().max(4000),z.number().finite().min(-1e12).max(1e12),z.boolean(),z.array(z.string().max(100)).max(30)])).refine(value=>Object.keys(value).length<=30);
