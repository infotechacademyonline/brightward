"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/**
 * FAQ accordion, on Radix so the keyboard and screen-reader behaviour is not
 * hand-rolled (CLAUDE.md). The circled chevron flips and fills gold when the
 * item is open, which is the design's own treatment.
 */
export function Accordion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("border-t border-border", className)}
    >
      {children}
    </AccordionPrimitive.Root>
  );
}

export function AccordionItem({
  value,
  question,
  children,
}: {
  value: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <AccordionPrimitive.Item value={value} className="border-b border-border">
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger
          className={cn(
            "group flex min-h-19 w-full cursor-pointer items-center justify-between gap-6",
            "border-0 bg-transparent px-1 py-5 text-left",
            "font-head text-[21px] leading-snug font-bold tracking-[-0.01em] text-ink",
            "hover:text-primary-strong",
          )}
        >
          {question}
          <span
            className={cn(
              "flex size-10 flex-none items-center justify-center rounded-pill border border-border-strong text-ink",
              "duration-menu transition-[transform,background-color,border-color,color]",
              "group-data-[state=open]:rotate-180 group-data-[state=open]:border-accent",
              "group-data-[state=open]:bg-accent group-data-[state=open]:text-on-accent",
            )}
          >
            <Icon name="ChevronDown" size={20} />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden">
        <div className="pr-4 pb-7 pl-1 text-muted md:pr-16">{children}</div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}
