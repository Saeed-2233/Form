import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
interface FormInputProps {
  label: string;
  type: string;
  name: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
  touched,
}) => {
  return (
    <div className=" flex flex-col w-full gap-4">
      <Label htmlFor="name" className="whitespace-nowrap pt-4">
        {label}
      </Label>
      <Input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="focus:border-amber-200 focus:ring-amber-200"
      />
      {touched && error && (
        <p className="text-red-400 mr-9 text-sm whitespace-nowrap">{error}</p>
      )}
    </div>
  );
};

export default FormInput;
