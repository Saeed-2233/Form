import { Button } from "@/components/ui/button";
interface ButtonsProps {
  label?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export function Buttons({ label, type, onClick }: ButtonsProps) {
  return (
    <Button
      variant="outline"
      className="flex flex-col gap-2"
      type={type}
      onClick={onClick}
    >
      {label}
    </Button>
  );
}
