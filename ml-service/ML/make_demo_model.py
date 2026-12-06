"""
Creates a SMALL DEMO model from synthetic URLs so the whole project runs
immediately, without downloading a dataset.

!! This demo model is only good enough to show the app working end-to-end
   (obvious patterns like fake-login domains, .exe downloads, hacked-site
   index.php?option=com_content URLs).  For real accuracy train on a real
   dataset:  python ML/train_model.py malicious_phish.csv

Usage:  cd ml-service  &&  python ML/make_demo_model.py
"""
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pandas as pd

from ML.train_model import train

random.seed(7)

POPULAR = [
    "wikipedia.org", "github.com", "stackoverflow.com", "python.org", "nytimes.com", "bbc.com",
    "reddit.com", "medium.com", "linkedin.com", "twitter.com", "apple.com", "netflix.com",
    "spotify.com", "cloudflare.com", "mozilla.org", "ubuntu.com", "nasa.gov", "mit.edu",
    "harvard.edu", "iitb.ac.in", "unipune.ac.in", "irctc.co.in", "flipkart.com", "zomato.com",
    "swiggy.com", "paytm.com", "hdfcbank.com", "sbi.co.in", "icicibank.com", "timesofindia.com",
    "thehindu.com", "ndtv.com", "wordpress.com", "imdb.com", "quora.com", "paypal.com",
    "dropbox.com", "adobe.com", "oracle.com", "ibm.com", "w3schools.com", "geeksforgeeks.org",
    "coursera.org", "udemy.com", "khanacademy.org", "ted.com", "booking.com", "airbnb.com",
]
WORDS = ["news", "shop", "blog", "learn", "mail", "photo", "travel", "food", "music", "game",
         "tech", "sports", "health", "market", "cloud", "design", "data", "home", "club", "city"]
BRANDS = ["paypal", "apple", "amazon", "microsoft", "netflix", "google", "facebook", "instagram",
          "hdfc", "sbi", "icici", "paytm", "dhl", "fedex", "whatsapp", "binance", "coinbase", "ebay"]
KW = ["login", "secure", "verify", "account", "update", "signin", "billing", "confirm", "support",
      "wallet", "alert", "unlock", "recover", "password"]
BAD_TLD = ["xyz", "top", "tk", "ml", "ga", "cf", "gq", "info", "online", "site", "club", "ru", "icu", "buzz", "click"]
GOOD_TLD = ["com", "org", "net", "in", "edu", "co.uk"]


def rnd_ip():
    return ".".join(str(random.randint(1, 254)) for _ in range(4))


def rnd_word(n=None):
    n = n or random.randint(5, 12)
    return "".join(random.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))


def benign():
    pre = random.choice(["", "www.", "", "blog.", "docs."])
    if random.random() < 0.7:
        dom = random.choice(POPULAR)
    else:
        dom = random.choice(WORDS) + random.choice(WORDS) + "." + random.choice(GOOD_TLD)
    path = random.choice([
        "", "/", "/about", "/contact", "/products/%d" % random.randint(1, 999),
        "/wiki/%s_%s" % (random.choice(WORDS).title(), random.choice(WORDS).title()),
        "/blog/%d/%02d/%s" % (random.randint(2015, 2025), random.randint(1, 12), random.choice(WORDS)),
        "/search?q=%s" % random.choice(WORDS), "/docs/getting-started", "/category/%s" % random.choice(WORDS),
    ])
    scheme = random.choice(["https://", "https://", "http://", ""])
    return f"{scheme}{pre}{dom}{path}"


def phishing():
    b, k = random.choice(BRANDS), random.choice(KW)
    tld = random.choice(BAD_TLD)
    style = random.randint(0, 5)
    if style == 0:
        return f"http://{b}-{k}.{rnd_word()}{random.randint(1, 99)}.{tld}/{k}/index.php?id={random.randint(1000, 99999)}"
    if style == 1:
        return f"https://{b}.{k}.{rnd_word()}.{tld}/{k}-{rnd_word(6)}/confirm.html"
    if style == 2:
        return f"http://{rnd_ip()}/{b}/{k}.php?session={rnd_word(16)}"
    if style == 3:
        return f"http://{b}.com@{rnd_word()}.{tld}/{k}"
    if style == 4:
        return f"{b}-{k}-{rnd_word(5)}-{random.choice(KW)}.{tld}/webscr?cmd=_{k}&dispatch={rnd_word(20)}"
    return f"https://secure-{b}{random.randint(10, 999)}.{rnd_word()}.{tld}/{k}/{random.choice(KW)}.php"


def malware():
    ext = random.choice(["exe", "apk", "zip", "scr", "msi", "rar", "bat"])
    style = random.randint(0, 3)
    host = rnd_ip() if style % 2 == 0 else f"{rnd_word()}.{random.choice(BAD_TLD)}"
    if style < 2:
        return f"http://{host}/{rnd_word(8)}.{ext}"
    return f"http://{host}/download/{random.choice(['setup', 'update', 'crack', 'keygen', 'installer'])}_{random.randint(1, 9999)}.{ext}"


def defacement():
    dom = f"{rnd_word()}.{random.choice(['com', 'org', 'net', 'in', 'co.id', 'edu.pk'])}"
    n, m = random.randint(1, 500), random.randint(1, 60)
    return random.choice([
        f"{dom}/index.php?option=com_content&view=article&id={n}&catid={m}",
        f"{dom}/index.php?option=com_content&task=view&id={n}&Itemid={m}",
        f"{dom}/component/content/article/{m}-{rnd_word(6)}/{n}-{rnd_word(8)}",
        f"{dom}/modules.php?name=News&file=article&sid={n}",
        f"{dom}/index.php?option=com_k2&view=item&id={n}:{rnd_word(8)}&Itemid={m}",
    ])


def build(n_each=1500):
    rows = []
    for gen, label in ((benign, "benign"), (phishing, "phishing"), (malware, "malware"), (defacement, "defacement")):
        for _ in range(n_each):
            rows.append((gen(), label))
    return pd.DataFrame(rows, columns=["url", "type"])


if __name__ == "__main__":
    df = build()
    print("Synthetic demo dataset:", df["type"].value_counts().to_dict())
    train(df, n_estimators=120)
