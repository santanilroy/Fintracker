import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import HelpCenter from "@/components/HelpCenter";

export default async function HelpPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  return <HelpCenter />;
}
