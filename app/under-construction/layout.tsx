import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Under Construction | Micasa Doors Pvt. Ltd.",
  description:
    "Micasa Doors Pvt. Ltd. website is currently under construction. Reach us at +91 98330 99888 or maheshtimber1985@gmail.com.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UnderConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
