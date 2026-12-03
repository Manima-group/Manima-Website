"""Management commands.

  python -m app.cli create-admin --email you@manima.co.in --name "Your Name" [--role super_admin]

The password is read interactively (never passed on the command line or stored in shell history).
"""
import argparse
import getpass
import sys

from .db import SessionLocal
from . import models
from .security import hash_password


def create_admin(email: str, name: str, role: str):
    if role not in models.ROLES:
        sys.exit(f"Unknown role. Choose from: {', '.join(models.ROLES)}")
    pw = getpass.getpass("Password (min 12 chars): ")
    if len(pw) < 12 or pw != getpass.getpass("Repeat password: "):
        sys.exit("Passwords must match and be at least 12 characters.")
    db = SessionLocal()
    if db.query(models.User).filter_by(email=email.lower()).first():
        sys.exit("User already exists.")
    db.add(models.User(email=email.lower(), name=name, role=role, password_hash=hash_password(pw)))
    db.commit()
    print(f"Created {role} {email}")


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("create-admin")
    c.add_argument("--email", required=True)
    c.add_argument("--name", required=True)
    c.add_argument("--role", default="super_admin")
    sub.add_parser("process-outbox")
    a = p.parse_args()
    if a.cmd == "create-admin":
        create_admin(a.email, a.name, a.role)
    elif a.cmd == "process-outbox":
        from .outbox import process_pending
        print(process_pending(limit=500))


if __name__ == "__main__":
    main()
