# Production readiness checklist

The current app is not production-ready for real student health records or medication administration.

- [ ] Clinical governance: signed approval of symptom triage and every medicine protocol by qualified professionals.
- [ ] School governance: named responsible adults and documented coverage when the infirmary is unattended.
- [ ] Student identity: server-side account provisioning; no public self-registration; secure PIN setup/reset; rate limiting and lockout.
- [ ] Staff identity: individual accounts, MFA, role-based access, periodic access review.
- [ ] Database: separate dev/staging/prod projects; reviewed migrations; least-privilege RLS; backups and restore tests.
- [ ] API: server-side validation, authorization on every request, CSRF/session controls, rate limiting, audit logging.
- [ ] Medication safety: exact product/strength/form, allergy checks, duplicate/previous-dose checks, expiry/stock checks, independent adult approval and administration record.
- [ ] No unattended dispensing: fail closed if authorized adult is not physically responsible and available.
- [ ] Privacy: PDPA review, guardian/school notices and lawful basis, data minimization, retention/deletion policy, breach response.
- [ ] Security: dependency review, secret scanning, penetration test, logging without unnecessary health data.
- [ ] Operations: emergency escalation plan, staff training, downtime process, incident reporting.
- [ ] Accessibility and device testing across supported phones, tablets and desktops.
