import type { Metadata } from "next";
import Link from "next/link";
import { PageBoard, Receipt } from "@/components/Desk";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Partnerships",
  "Explore publishing, testing and market research with Probably Fine Labs for independent app builders and small teams.",
  "/partnerships",
);

export default function Partnerships() {
  return (
    <div className="wrap">
      <PageBoard
        label="partnerships"
        title={
          <>
            You built the app. <em>Let’s get it to users.</em>
          </>
        }
        lede="Coding agents make it easier to build an app. Testing it with real people and getting it into their hands takes a different set of skills. We’re developing a publishing and research service for independent developers and small teams."
        actions={
          <Link className="btn primary" href="/contact?topic=collab">
            Tell us about your app <ArrowRight />
          </Link>
        }
      >
        <Receipt
          at={{ right: "6%", top: "16%", r: 4 }}
          title="Release options"
          rows={[
            ["Windows", "Microsoft Store"],
            ["Android", "Google Play"],
            ["Web", "pflabs.in"],
          ]}
        />
      </PageBoard>

      <section aria-labelledby="partner-support">
        <h2 id="partner-support">What we’re exploring</h2>
        <div className="feature-grid">
          <article className="feature">
            <h3>Windows publishing</h3>
            <p>
              Prepare your app and its listing for the Microsoft Store. For
              suitable projects, we could publish through the lab’s publisher
              account.
            </p>
          </article>
          <article className="feature">
            <h3>Android publishing</h3>
            <p>
              Plan closed testing and prepare your Google Play listing. For
              suitable projects, we could also explore publishing through the
              lab’s developer account.
            </p>
          </article>
          <article className="feature">
            <h3>Web launches</h3>
            <p>
              Get help deploying your web app and explore hosting it on a
              dedicated pflabs.in subdomain.
            </p>
          </article>
          <article className="feature">
            <h3>Product and market research</h3>
            <p>
              Find out who might use your app, what they already use, and what
              would make them switch. A focused market study can help you
              decide what to test or improve before launch.
            </p>
          </article>
        </div>
      </section>

      <section className="prose" aria-labelledby="playx">
        <h2 id="playx">In development · PlayX</h2>
        <p>
          We’re building PlayX, a community-driven platform for closed app
          testing. Its marketplace is designed to let developers recruit
          testers for their own apps and sign up to test other developers’ apps.
        </p>
        <a
          className="btn ghost"
          href="https://playx.pflabs.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore PlayX <ArrowUpRight />
        </a>
      </section>
    </div>
  );
}
