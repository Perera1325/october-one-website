import { linkPage } from "@/lib/newsletter";

const handle = (request: Request) => linkPage(request, "confirm");
export { handle as GET, handle as POST };
