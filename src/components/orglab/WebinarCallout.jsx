import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

export default function WebinarCallout() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Start Here — September 24</p>
        <h2 className="font-display text-3xl font-normal text-foreground mb-8">
          Begin with the webinar.
        </h2>
        <div className="border border-forest-ink/10 rounded-lg p-8">
          <div className="flex items-start gap-3 mb-6">
            <Calendar className="w-5 h-5 text-muted-foreground mt-1 shrink-0" strokeWidth={1.5} />
            <div>
              <h3 className="font-display text-xl font-normal text-foreground mb-1">
                The Flourishing Age: a new way to design organizations in the age of AI
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                A live presentation followed with Q+A
              </p>
            </div>
          </div>
          <div className="space-y-1 mb-8 sm:pl-8">
            <p className="font-body text-sm text-foreground">Thursday, September 24, 2026</p>
            <p className="font-body text-sm text-muted-foreground">11:00 AM Pacific / 2:00 PM Eastern · 60 minutes</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.linkedin.com/events/7498088732600852480/"
              className="btn-night px-6 py-3 rounded-md"
            >
              Register for the Webinar <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/events/webinars"
              className="inline-flex items-center gap-1 text-sm font-body font-semibold text-primary hover:underline"
            >
              All webinars <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
