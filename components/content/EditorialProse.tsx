import React from "react";
import { cn } from "@/lib/utils";

interface EditorialProseProps {
  html: string;
  className?: string;
}

export function EditorialProse({ html, className }: EditorialProseProps) {
  return (
    <div
      className={cn("editorial-prose", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
