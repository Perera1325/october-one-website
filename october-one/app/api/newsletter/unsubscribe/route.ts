import { linkPage } from "@/lib/newsletter";

const handle = (request: Request) => linkPage(request, "unsubscribe");
export { handle as GET, handle as POST };
