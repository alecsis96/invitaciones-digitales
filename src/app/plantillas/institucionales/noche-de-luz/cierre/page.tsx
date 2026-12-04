import { notFound } from "next/navigation";
import { SherTemplateDemo } from "@/components/sher/SherTemplateDemo";
import { nocheDeLuzDemo } from "@/lib/sher/noche-de-luz";

export default function NocheDeLuzCommercialExport() {
  if (!nocheDeLuzDemo.enabled || process.env.SHER_NOCHE_DE_LUZ_EXPORT !== "true") notFound();
  return <SherTemplateDemo templateId="inst-nav-01"><></></SherTemplateDemo>;
}
