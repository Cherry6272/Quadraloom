"use client";

import React from "react";


interface TimelineContentProps {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}

export const TimelineContent: React.FC<TimelineContentProps> = ({
  as: Component = "div",
  className,
  children,
}) => {
  return (
    <Component className={className}>
      {children}
    </Component>
  );
};
