
export const metadata = {
  title: "Mass Monster • iPhone Training & Nutrition",
  description: "Light-only training + nutrition planner with machine/free-weight variants, saved weights, and rest timers.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
