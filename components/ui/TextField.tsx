import { InputHTMLAttributes, ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: ReactNode;
  trailingIcon?: ReactNode;
}

export default function TextField({
  label,
  icon,
  trailingIcon,
  className = "",
  ...props
}: TextFieldProps) {
  return (
    <div className={`w-[479px] ${className}`}>
      <label className="mb-[11px] block font-pretendard text-[20px] font-semibold text-black">
        {label}
      </label>
      <div className="relative h-[53px] w-[479px] rounded-[15px] border border-black">
        <span className="absolute left-[23px] top-1/2 -translate-y-1/2">{icon}</span>
        <input
          className="h-full w-full rounded-[15px] bg-transparent pl-[63px] pr-[45px] font-pretendard text-[18px] text-black outline-none placeholder:text-[#717171]"
          {...props}
        />
        {trailingIcon && (
          <span className="absolute right-[23px] top-1/2 -translate-y-1/2">
            {trailingIcon}
          </span>
        )}
      </div>
    </div>
  );
}
