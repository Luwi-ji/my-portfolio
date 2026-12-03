export const writingCategories = [
  "Software Engineering",
  "Cybersecurity",
  "AI Engineering",
  "Development Lessons",
  "Product Building",
] as const;

export type WritingCategory = (typeof writingCategories)[number];

export interface Article {
  title: string;
  href: string;
  category: WritingCategory;
  topic: string;
  /** Position in the published series; used for ordering. */
  number: number;
  kind: "Article" | "Lab";
}

const GARDEN = "https://digitalgarden-three-sable.vercel.app";
const blog = (slug: string) => `${GARDEN}/cybersecurity/blogs/${slug}/`;
const lab = (slug: string) => `${GARDEN}/cybersecurity/labs/${slug}/`;

/**
 * Published in the Digital Garden. Add new entries here; categories with no
 * entries are hidden from the filter automatically.
 */
export const articles: Article[] = [
  { number: 1, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Networking is Everywhere", href: `${GARDEN}/` },
  { number: 2, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Every Network Has a Design", href: blog("002-every-network-has-a-design") },
  { number: 3, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "The Devices That Keep Networks Running", href: blog("003-the-devices-that-keep-networks-running") },
  { number: 4, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "How to Split Large Networks", href: blog("004-how-to-split-large-networks") },
  { number: 5, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "How Do Devices Find Each Other", href: blog("005-how-do-devices-find-each-other") },
  { number: 6, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "How Do Devices Get an IP Address", href: blog("006-how-do-devices-get-an-ip-address") },
  { number: 7, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Why Don't We Memorize IP Addresses", href: blog("007-why-don-t-we-memorize-ip-addresses") },
  { number: 8, kind: "Article", category: "Cybersecurity", topic: "Web", title: "What Really Happens When You Visit a Website", href: blog("008-what-really-happens-when-you-visit-a-website") },
  { number: 9, kind: "Article", category: "Cybersecurity", topic: "Web", title: "How Browsers and Servers Talk", href: blog("009-how-browsers-and-servers-talk") },
  { number: 10, kind: "Article", category: "Cybersecurity", topic: "Web", title: "How Websites Remember You", href: blog("010-how-websites-remember-you") },
  { number: 11, kind: "Article", category: "Cybersecurity", topic: "Linux", title: "My First Steps into Linux", href: blog("011-my-first-steps-into-linux") },
  { number: 12, kind: "Article", category: "Cybersecurity", topic: "Linux", title: "Learning How Linux Really Works", href: blog("012-learning-how-linux-really-works") },
  { number: 13, kind: "Article", category: "Cybersecurity", topic: "Linux", title: "Linux Beyond Basics", href: blog("013-linux-beyond-basics") },
  { number: 14, kind: "Article", category: "Cybersecurity", topic: "Operating Systems", title: "Getting to Know the Windows OS", href: blog("014-getting-to-know-the-windows-os") },
  { number: 15, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Understanding How Machines Communicate", href: blog("015-understanding-how-machines-communicate") },
  { number: 16, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Packets and Frames: What Actually Travels Across a Network", href: blog("016-packets-and-frames-what-actually-travels-across-a-network") },
  { number: 17, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Port Forwarding, Firewalls, VPNs, and Network Devices", href: blog("017-extending-my-network-knowledge-port-forwarding-firewalls-vp-ns-and-network-devices") },
  { number: 18, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "Understanding the Life of a Packet", href: blog("018-understanding-the-life-of-a-packet") },
  { number: 19, kind: "Article", category: "Cybersecurity", topic: "Networking", title: "What Happens After the Packet Leaves My Computer", href: blog("019-what-happens-after-the-packet-leaves-my-computer") },
  { number: 1, kind: "Lab", category: "Cybersecurity", topic: "Vulnerability Scanning", title: "Performing a Scan in Windows XP Using Tenable Nessus", href: lab("001-performing-a-scan-in-windows-xp-using-tenable-nessus") },
  { number: 2, kind: "Lab", category: "Cybersecurity", topic: "Vulnerability Scanning", title: "Scan in Ubuntu Using Tenable Nessus", href: lab("002-scan-in-ubuntu-using-tenable-nessus") },
];

/** Home page preview: hands-on labs first, then the most recent articles in the series. */
export const latestArticles = [...articles]
  .sort((a, b) => (a.kind === b.kind ? b.number - a.number : a.kind === "Lab" ? -1 : 1))
  .slice(0, 6);

export const GARDEN_URL = GARDEN;
