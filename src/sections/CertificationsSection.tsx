import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/Reveal';

export function CertificationsSection() {
  const visibleCertifications = PROFILE.certifications.filter((cert) => cert.visible !== false);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                Certifications
              </p>
              <h2
                id="certifications-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Verified Credentials
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Verified academic &amp; technical coursework certifications
            </p>
          </div>
        </Reveal>

        <div
          className={`mt-8 grid gap-5 ${
            visibleCertifications.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCertifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <article className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <Award className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">{cert.title}</h3>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Verified
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        Issued by <span className="font-semibold text-[var(--text-primary)]">{cert.issuer}</span>
                        {cert.date ? ` · Completed ${cert.date}` : ''}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs md:min-w-[260px]">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Issuer</dt>
                      <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">{cert.issuer}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Date</dt>
                      <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">{cert.date || 'Verified'}</dd>
                    </div>
                  </dl>
                </div>

                {cert.certificateImage && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
                    <img
                      src={cert.certificateImage}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="w-full object-cover"
                    />
                  </div>
                )}

                {cert.verificationUrl && (
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verify Credential</span>
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
