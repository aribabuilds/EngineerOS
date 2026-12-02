import Link from "next/link";
import { shell } from "@/content/site";
import Nebula from "@/components/ui/Nebula";

export default function NotFound() {
  return (
    <main id="main" className="section relative flex min-h-[70vh] items-center">
      <Nebula color="purple" className="left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2" />
      <div className="container-x text-center">
        <p className="mono text-[13px] tracking-[0.12em] text-muted">{"// 404"}</p>
        <h1 className="h2 mt-5">
          {shell.notFound.lead}{" "}
          <Link href="/" className="mono text-gradient underline decoration-[rgba(168,85,247,.5)] underline-offset-8">
            {shell.notFound.link}
          </Link>
        </h1>
      </div>
    </main>
  );
}
