import { Braces, CalendarDays, FileCode2, FileText, Mail } from "lucide-react";

const BY_NAME = { "contact.ts": [Mail, "text-ide-pink"], "book-a-call.ts": [CalendarDays, "text-ide-coral"] };
const BY_TYPE = {
  tsx: [FileCode2, "text-ide-sky"],
  md: [FileText, "text-ide-mint"],
  json: [Braces, "text-ide-amber"],
  php: [FileCode2, "text-ide-violet"],
};

export default function FileIcon({ name, size = 15 }) {
  const [Icon, color] = BY_NAME[name] || BY_TYPE[name.split(".").pop()] || BY_TYPE.md;
  return <Icon size={size} className={`shrink-0 ${color}`} aria-hidden="true" />;
}
