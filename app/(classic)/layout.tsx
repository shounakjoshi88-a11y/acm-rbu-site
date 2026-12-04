import type { Metadata } from "next";
import "../../themes/classic/fonts.css";
import "../../themes/classic/site.css";

export const metadata: Metadata = {
  title: "ACM RBU Student Chapter - Association for Computing Machinery, Ramdeobaba University",
  description: "The official ACM Student Chapter at Ramdeobaba University, Nagpur. Hands-on workshops, hackathons, mentorship and projects - assembled by students since 18 October 2018.",
};

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return children;
}
