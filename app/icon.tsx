import { ImageResponse } from "next/og";

import { getBrandInitials } from "@/lib/brand-mark";
import { companyName, mainLocationName } from "@/lib/company";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  const initials = getBrandInitials(mainLocationName || companyName);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 18,
          background: "linear-gradient(145deg, #11265d 0%, #2a54d6 100%)",
          color: "white",
          fontSize: 28,
          fontStyle: "italic",
          fontWeight: 900,
          letterSpacing: "0.08em",
          fontFamily: "Georgia, Times New Roman, serif",
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
