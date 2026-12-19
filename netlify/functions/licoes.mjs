import { L, SPK } from "../lib/licoes-data.mjs";
import { KL } from "../lib/licoes-kids.mjs";
import { LES, KLES, JKES, JAES } from "../lib/licoes-es.mjs";
import { check } from "../lib/auth.mjs";
import { CUR, CURES } from "../lib/licoes-curinga.mjs";
import { JK, JA } from "../lib/jogos-data.mjs";
const kid = kl => kl.map(l => [l.t, "k", l.s.map(x => [x.en, x.pt]), { cat: l.cat, em: l.em, g: l.s.map(x => x.g), w: l.s.map(x => x.w), e: l.s.map(x => x.e) }]);
const K = kid(KL), KES = kid(KLES);
export default async (req) => { const c = await check(req); if (c.error) return Response.json({ error: c.error, expira_em: c.expira_em || null, plano: c.plano || null }, { status: c.status });
  const es = new URL(req.url).searchParams.get("lang") === "es";
  const A = es ? LES.concat(CURES) : L.concat(CUR), B = es ? KES : K, gK = es ? JKES : JK, gA = es ? JAES : JA;
  const lessons = c.admin ? A.concat(B) : c.plano === "kids" ? B : A;
  return Response.json({ L: lessons, SPK: c.plano === "kids" && !c.admin ? {} : SPK, admin: c.admin, expira_em: c.expira_em, plano: c.admin ? "admin" : c.plano,
    jogos: c.admin ? { JK: gK, JA: gA } : c.plano === "kids" ? { JK: gK } : { JA: gA } }); };
