import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "link";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", asChild = false, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
    const variantClasses = variant === "link" 
      ? "text-blue-600 underline-offset-4 hover:underline"
      : "bg-green-600 text-white hover:bg-green-700 px-4 py-2";

    if (asChild && React.Children.only(props.children)) {
      return React.cloneElement(props.children as React.ReactElement, {
        className: `${baseClasses} ${variantClasses} ${className || ""}`,
      });
    }

    return (
      <button
        className={`${baseClasses} ${variantClasses} ${className || ""}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
