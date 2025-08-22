"use client";

export default function FormattedNumber({ value}) {
  // Convert value to number and format with commas
  const formatted =
    typeof value === "number"
      ? value.toLocaleString("en-IN") // you can change "en-IN" to "en-US"
      : Number(value).toLocaleString("en-IN");

  return <>{formatted}</>;
}
