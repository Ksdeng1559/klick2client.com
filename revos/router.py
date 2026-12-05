"""Local ICM context assembly demonstrator. Not a production authorization boundary."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROLES = {
    "cmo": ("marketing-plan", "cmo.md", ["marketing-seo-specialist", "marketing-ai-citation-strategist"]),
    "cro": ("sales-plan", "cro.md", ["sales-outbound-strategist"]),
    "cfo": ("finance-review", "cfo.md", ["chief-financial-officer", "finance-fpa-analyst"]),
    "chief-of-staff": ("executive-brief", "chief-of-staff.md", ["specialized-chief-of-staff"]),
}

def assemble(tenant, role, task, authorized_tenants):
    # The caller must derive authorized_tenants from a trusted identity in production.
    if tenant not in authorized_tenants or tenant not in {"demo-roofing", "demo-other"}:
        raise PermissionError("Unknown or unauthorized demo tenant")
    if role not in ROLES or ROLES[role][0] != task:
        raise PermissionError("Role/task mismatch")
    base = (ROOT / "knowledge" / tenant).resolve()
    manifest = json.loads((base / "index.json").read_text())
    if manifest["tenant_id"] != tenant or manifest["classification"] != "synthetic":
        raise ValueError("Invalid demo manifest")
    documents = []
    for item in manifest["documents"]:
        if task not in item["tasks"]:
            continue
        path = (base / item["path"]).resolve()
        if not path.is_relative_to(base) or path.suffix != ".md":
            raise PermissionError("Invalid knowledge path")
        documents.append({"path": item["path"], "source": item["source"], "status": item["status"], "content": path.read_text()})
    if not documents:
        raise ValueError("No applicable documents")
    _, profile, specialists = ROLES[role]
    return {"tenant_id": tenant, "role": role, "task": task, "knowledge_version": manifest["version"],
            "classification": "synthetic", "governance": (ROOT / "AGENTS.md").read_text(),
            "role_context": (ROOT / "agents" / profile).read_text(), "specialist_refs": specialists,
            "documents": documents, "external_execution": False, "approval_required": True}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tenant", required=True, choices=["demo-roofing", "demo-other"])
    parser.add_argument("--role", required=True, choices=ROLES)
    parser.add_argument("--task", required=True)
    args = parser.parse_args()
    # Explicit synthetic CLI fixture only. Never use this authorization mechanism in production.
    print(json.dumps(assemble(args.tenant, args.role, args.task, {args.tenant}), indent=2))

if __name__ == "__main__":
    main()
