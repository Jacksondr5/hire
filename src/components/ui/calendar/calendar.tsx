"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, type DayPickerProps } from "react-day-picker";

import { cn } from "~/lib/utils";
import { buttonClassName } from "../button/button";

export type CalendarProps = DayPickerProps & {
  "aria-describedby"?: string;
  "aria-label"?: string;
  dataTestId: string;
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  dataTestId,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      data-testid={dataTestId}
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        // Layout
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        month_caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "font-sans text-sm font-medium text-slate-12",
        nav: "flex items-center gap-1",
        button_previous: cn(
          buttonClassName({ variant: "outline" }),
          "bg-olive-2 border-olive-6 text-slate-12 focus:border-grass-8 focus:ring-grass-8/50 size-7 rounded-md p-0 opacity-50 transition-colors hover:opacity-100 focus:ring-2 absolute left-1",
        ),
        button_next: cn(
          buttonClassName({ variant: "outline" }),
          "bg-olive-2 border-olive-6 text-slate-12 focus:border-grass-8 focus:ring-grass-8/50 size-7 rounded-md p-0 opacity-50 transition-colors hover:opacity-100 focus:ring-2 absolute right-1",
        ),
        month_grid: "w-full border-collapse space-x-1",
        weekdays: "flex",
        weekday: "text-slate-11 w-8 font-normal text-[0.8rem] font-sans",
        week: "flex w-full mt-2",
        day: cn(
          // Selected day background, focus, and rounded corners
          "relative p-0 text-center font-sans text-sm focus-within:relative focus-within:z-20",
        ),
        day_button: cn(
          buttonClassName({ variant: "ghost" }),
          "size-8 rounded-md p-0 font-normal transition-colors aria-selected:opacity-100",
        ),
        selected:
          "bg-grass-9 !text-grass-1 hover:bg-grass-10 hover:text-grass-1 focus:bg-grass-10 focus:text-grass-1",
        today: "bg-olive-4 text-slate-12",
        outside: "day-outside text-slate-8 aria-selected:text-slate-8",
        hidden: "invisible",
        range_start: "rounded-l-md",
        range_end: "rounded-r-md",
        range_middle: "rounded-none",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, ...props }) =>
          orientation === "left" ? (
            <ChevronLeft className="size-4" {...props} />
          ) : (
            <ChevronRight className="size-4" {...props} />
          ),
      }}
      {...props}
    />
  );
}

export { Calendar };
