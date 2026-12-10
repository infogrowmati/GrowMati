import { permanentRedirect } from "next/navigation";

export default function LegacyWorkPage() {
  permanentRedirect("/work/data-mrv-engine");
}
