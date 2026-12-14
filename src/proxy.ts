import {NextResponse,type NextRequest} from "next/server";
/**
 * Apenas informa a projeção da interface; autenticação e permissões continuam nos serviços.
 * - /admin/jornadas: gestão com resumos próprios, sem o documento completo no layout.
 * - /admin/eventos: gestão legada, única tela que lista/exporta inscrições com detalhes.
 */
export function proxy(request:NextRequest){
 const headers=new Headers(request.headers);
 headers.delete("x-portal-registrations");
 if(request.nextUrl.pathname.startsWith("/admin/jornadas"))headers.set("x-portal-journeys-view","summary");
 else if(request.nextUrl.pathname.startsWith("/admin/eventos"))headers.set("x-portal-registrations","detalhes");
 return NextResponse.next({request:{headers}});
}
export const config={matcher:["/admin/jornadas/:path*","/admin/eventos/:path*"]};
