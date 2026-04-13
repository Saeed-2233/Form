import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TextProps {
  label: string;
  placeholder?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}
const Text = ({ label, placeholder, name, value, onChange }: TextProps) => {
  return (
    <div>
      <Label htmlFor="message" className="mb-2">
        {label}
      </Label>
      <Textarea
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Text;
