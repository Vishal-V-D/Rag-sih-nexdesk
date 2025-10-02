// pages/Settings/Settings.js
import dynamic from "next/dynamic";

// disable SSR so React Router works
const SettingsComponent = dynamic(
  () => import("../../components/settingscomponent"),
  { ssr: false }
);

export default SettingsComponent;
