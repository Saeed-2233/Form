import Text from "./Text";
interface TextareaWithLabelProps {
  label: string;
  placeholder?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export function TextareaWithLabel({ value, onChange }: TextareaWithLabelProps) {
  return (
    <div className="grid gap-3 max-w-90 ml-2 mt-4 ">
      <Text
        label="Notes"
        placeholder="Enter notes"
        name="notes"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
