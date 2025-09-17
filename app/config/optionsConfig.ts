// optionsConfig.ts
import { FileText, User, MessageSquare, List, Layers } from "lucide-react"; 
import { OptionKey } from "../redux/slices/options";

export type OptionConfig = {
  label: string;
  icon: React.ElementType; // any React component (Lucide icon)
  togglable: boolean;
};

export const OPTION_CONFIG: Record<OptionKey, OptionConfig> = {
  All: {
    label: "All",
    icon: Layers,   // pick any relevant icon
    togglable: false,
  },
  Files: {
    label: "Files",
    icon: FileText,
    togglable: true,
  },
  People: {
    label: "People",
    icon: User,
    togglable: true,
  },
  Chats: {
    label: "Chats",
    icon: MessageSquare,
    togglable: true,
  },
  Lists: {
    label: "Lists",
    icon: List,
    togglable: true,
  },
};
