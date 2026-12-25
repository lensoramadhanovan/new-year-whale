import { redirect } from "next/navigation";

export default function HomePage() {
  // Default landing mengarah ke form pengunjung yang terkunci (submit-only)
  redirect("/wish?event=ny2027");
}
