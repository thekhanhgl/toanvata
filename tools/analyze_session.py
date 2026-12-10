"""Describe one CSV exported by the vector lab. Run locally, never upload research data."""
import argparse
import csv
import json
import math
import statistics as stats
from pathlib import Path


def analyze(path, independent=False):
    with Path(path).open(encoding="utf-8-sig", newline="") as source:
        rows = list(csv.DictReader(source))
    if not rows or len({(r["type"], r["session"]) for r in rows}) != 1:
        raise ValueError("Use one nonempty session of one type.")
    if rows[0]["type"] not in ("RESEARCH", "DEMO"):
        raise ValueError("Unknown session type.")
    seen = set()
    groups = {"adaptive": [], "fixed": []}
    totals = dict.fromkeys(groups, 0)
    for r in rows:
        key, arm = r["participant"], r["arm"]
        if not key or key in seen or arm not in groups:
            raise ValueError("Duplicate participant, missing code, or invalid group.")
        seen.add(key)
        pre = float(r["pre"])
        if not 0 <= pre <= 10:
            raise ValueError("Invalid pre score.")
        totals[arm] += 1
        if r["post"] != "":
            post = float(r["post"])
            if not 0 <= post <= 10:
                raise ValueError("Invalid post score.")
            groups[arm].append(post - pre)
    result = {"type": rows[0]["type"], "groups": {}}
    for arm, scores in groups.items():
        n = len(scores)
        result["groups"][arm] = {
            "enrolled": totals[arm], "paired": n,
            "completion_rate": n / totals[arm] if totals[arm] else None,
            "mean_gain": stats.mean(scores) if n else None,
            "median_gain": stats.median(scores) if n else None,
            "sample_sd_gain": stats.stdev(scores) if n > 1 else None,
        }
    a, b = groups.values()
    if a and b:
        result["difference_in_mean_gains"] = stats.mean(a) - stats.mean(b)
    if independent and min(len(a), len(b)) >= 2:
        from scipy.stats import t
        na, nb = len(a), len(b)
        va, vb = stats.variance(a), stats.variance(b)
        u, v = va / na, vb / nb
        if u + v > 0:
            df = (u + v)**2 / (u*u/(na-1) + v*v/(nb-1))
            diff = result["difference_in_mean_gains"]
            se = math.sqrt(u + v)
            delta = t.ppf(.975, df) * se
            result["welch_ci95"] = [diff-delta, diff+delta]
            result["welch_p_two_sided"] = float(2*t.sf(abs(diff/se), df))
            pooled = math.sqrt(((na-1)*va+(nb-1)*vb)/(na+nb-2))
            result["hedges_g_approx"] = (1-3/(4*(na+nb-2)-1))*diff/pooled
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv")
    parser.add_argument("--independent", action="store_true",
                        help="Enable Welch inference only after checking individual independence, distribution and missingness; requires SciPy.")
    args = parser.parse_args()
    print(json.dumps(analyze(args.csv, args.independent), indent=2, allow_nan=False))
