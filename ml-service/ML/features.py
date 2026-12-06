"""
RECONSTRUCTED - the original ML/features.py is not in the project report.

App.py only needs `extract_features(url)` to return a dict that
  * contains a "url" key (App.py drops it) and
  * contains a "tld" key (a string, App.py label-encodes it),
  * everything else numeric.
The training scripts in this folder use the very same function, so the model and
the API always see identical features in the same order.
"""
import math
import re
from collections import Counter
from urllib.parse import urlparse

SUSPICIOUS_WORDS = [
    "login", "signin", "verify", "secure", "account", "update", "bank", "paypal",
    "confirm", "password", "webscr", "ebay", "free", "bonus", "lucky", "support",
    "wallet", "billing", "alert", "suspend", "invoice", "unlock", "recover",
]
SHORTENERS = (
    "bit.ly", "goo.gl", "tinyurl.com", "t.co", "ow.ly", "is.gd", "buff.ly",
    "adf.ly", "bit.do", "cutt.ly", "rb.gy", "shorturl.at", "tiny.cc",
)
BAD_EXTENSIONS = (".exe", ".apk", ".scr", ".bat", ".msi", ".zip", ".rar", ".jar", ".dll", ".js", ".vbs")
IP_RE = re.compile(r"^(\d{1,3}\.){3}\d{1,3}$")


def _entropy(s: str) -> float:
    if not s:
        return 0.0
    counts = Counter(s)
    n = len(s)
    return -sum((c / n) * math.log2(c / n) for c in counts.values())


def extract_features(url: str) -> dict:
    raw = str(url).strip()
    parse_target = raw if "://" in raw else "http://" + raw
    try:
        p = urlparse(parse_target)
        host = (p.hostname or "").lower()
        path = p.path or ""
        query = p.query or ""
        has_port = 1 if p.port else 0
    except ValueError:
        host, path, query, has_port = "", "", "", 0

    labels = [l for l in host.split(".") if l]
    tld = labels[-1] if len(labels) > 1 else (labels[0] if labels else "")
    lower = raw.lower()

    digits = sum(ch.isdigit() for ch in raw)
    letters = sum(ch.isalpha() for ch in raw)
    tokens = re.split(r"[^A-Za-z0-9]+", raw)

    return {
        "url": raw,  # dropped by App.py before prediction
        "url_length": len(raw),
        "hostname_length": len(host),
        "path_length": len(path),
        "query_length": len(query),
        "num_dots": raw.count("."),
        "num_hyphens": raw.count("-"),
        "num_hyphens_host": host.count("-"),
        "num_underscores": raw.count("_"),
        "num_slashes": raw.count("/"),
        "num_digits": digits,
        "num_letters": letters,
        "digit_ratio": digits / max(len(raw), 1),
        "num_at": raw.count("@"),
        "num_question": raw.count("?"),
        "num_equals": raw.count("="),
        "num_amp": raw.count("&"),
        "num_percent": raw.count("%"),
        "num_hash": raw.count("#"),
        "has_ip": 1 if IP_RE.match(host) else 0,
        "is_https": 1 if lower.startswith("https") else 0,
        "has_port": has_port,
        "num_subdomains": max(len(labels) - 2, 0),
        "path_depth": len([s for s in path.split("/") if s]),
        "suspicious_words": sum(w in lower for w in SUSPICIOUS_WORDS),
        "is_shortener": 1 if any(host == s or host.endswith("." + s) for s in SHORTENERS) else 0,
        "bad_extension": 1 if path.lower().endswith(BAD_EXTENSIONS) else 0,
        "has_php": 1 if ".php" in lower else 0,
        "host_entropy": _entropy(host),
        "url_entropy": _entropy(raw),
        "longest_token": max((len(t) for t in tokens), default=0),
        "double_slash_in_path": 1 if "//" in path else 0,
        "tld_length": len(tld),
        "tld": tld,
    }
