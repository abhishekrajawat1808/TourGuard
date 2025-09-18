"use client";
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

export function Button({ className, variant = "default", asChild, ...props }: any) {
  const Comp: any = asChild ? (props as any).children?.type ?? "button" : "button";
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        "ring-offset-[hsl(var(--background))]",
        variant === "default" && "bg-brand text-white hover:opacity-90",
        variant === "outline" && "border border-border bg-transparent hover:bg-muted/40",
        variant === "ghost" && "hover:bg-muted/50",
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-xl p-6", className)} {...props} />;
}

export function Badge({ className, variant = "default", ...props }: any) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "success" && "bg-[rgba(48,209,88,0.15)] text-[#30D158]",
        variant === "warning" && "bg-[rgba(255,176,32,0.15)] text-[#FFB020]",
        variant === "info" && "bg-[rgba(0,229,255,0.15)] text-[#00E5FF]",
        variant === "default" && "bg-muted text-foreground",
        className
      )}
      {...props}
    />
  );
}

export const Tabs = TabsPrimitive.Root;
export const TabsList = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof TabsPrimitive.List>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.List ref={ref} className={cn("inline-flex gap-2 p-1 glass rounded-lg", className)} {...props} />
  )
);
TabsList.displayName = "TabsList";
export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "px-3 py-1.5 rounded-md text-sm data-[state=active]:bg-brand data-[state=active]:text-white",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";
export const TabsContent = TabsPrimitive.Content;

export const Accordion = AccordionPrimitive.Root;
export const AccordionItem = AccordionPrimitive.Item;
export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof AccordionPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn("w-full text-left py-3 font-medium", className)}
      {...props}
    />
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";
export const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof AccordionPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Content ref={ref} className={cn("pb-4 text-sm", className)} {...props} />
));
AccordionContent.displayName = "AccordionContent";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogContent = ({ className, ...props }: any) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50" />
    <DialogPrimitive.Content className={cn("fixed left-1/2 top-1/2 w-[95vw] max-w-xl -translate-x-1/2 -translate-y-1/2 glass rounded-xl p-6", className)} {...props} />
  </DialogPrimitive.Portal>
);

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;
export const TooltipContent = ({ className, ...props }: any) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content className={cn("glass rounded-md px-2 py-1 text-xs", className)} {...props} />
  </TooltipPrimitive.Portal>
);

// Sheet (side panel) built on Dialog
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export function SheetContent({ side = "right", className, ...props }: any) {
  const sideClass =
    side === "right"
      ? "right-0 top-0 h-full w-[90vw] max-w-sm translate-x-0"
      : side === "left"
      ? "left-0 top-0 h-full w-[90vw] max-w-sm"
      : side === "bottom"
      ? "left-1/2 bottom-0 w-full max-w-2xl -translate-x-1/2"
      : "left-1/2 top-0 w-full max-w-2xl -translate-x-1/2";
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50" />
      <DialogPrimitive.Content
        className={cn(
          "fixed glass p-6 rounded-none",
          sideClass,
          className
        )}
        {...props}
      />
    </DialogPrimitive.Portal>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-2",
        props.className
      )}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-2",
        props.className
      )}
    />
  );
}

// Styled Select wrapper (native)
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "tg-select w-full text-sm",
        props.className
      )}
    />
  );
}


