import { notFound, redirect } from "next/navigation";
import { nocheDeLuzDemo } from "@/lib/sher/noche-de-luz";

export default function NocheDeLuzPage() {
  if (!nocheDeLuzDemo.enabled || !nocheDeLuzDemo.url) notFound();
  redirect(nocheDeLuzDemo.url);
}
