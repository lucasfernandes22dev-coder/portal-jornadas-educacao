import { redirect } from "next/navigation";
/** O catálogo passou para Como Funciona; o endereço antigo continua válido. */
export default function Formacoes() {
  redirect("/como-funciona");
}
