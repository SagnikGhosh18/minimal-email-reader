import { Email } from "./email";

interface EmailCardProps {
  email: Email;
  onSelect: (id: string) => void;
}

export type { EmailCardProps };
