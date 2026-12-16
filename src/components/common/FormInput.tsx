import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type FormInputProps = React.ComponentProps<typeof Input>;

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        className={cn(
          "h-11 rounded-lg border-[var(--brand-border)] bg-white px-3.5 text-sm text-[var(--brand-heading)] placeholder:text-[var(--brand-muted)]/70",
          className
        )}
        {...props}
      />
    );
  }
);

FormInput.displayName = "FormInput";
