import { SettingsPage } from "@/features/admin";
import { getArtistSettings } from "@/features/artist/services/artistSettings";
import { requireAdmin } from "@/lib/auth/admin";

export default async function Page() {
  await requireAdmin();
  const settings = await getArtistSettings();
  return <SettingsPage initialSettings={settings} />;
}
