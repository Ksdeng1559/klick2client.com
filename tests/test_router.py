import unittest
from revos.router import assemble

class RouterTests(unittest.TestCase):
    def test_marketing_context(self):
        result = assemble("demo-roofing", "cmo", "marketing-plan", {"demo-roofing"})
        self.assertEqual(len(result["documents"]), 2)
        self.assertNotIn("DEMO_OTHER_ONLY", str(result))
        self.assertFalse(result["external_execution"])
    def test_role_minimization(self):
        result = assemble("demo-roofing", "cfo", "finance-review", {"demo-roofing"})
        self.assertEqual([d["path"] for d in result["documents"]], ["profile.md"])
    def test_unauthorized_tenant(self):
        with self.assertRaises(PermissionError):
            assemble("demo-other", "cmo", "marketing-plan", {"demo-roofing"})
    def test_traversal(self):
        with self.assertRaises(PermissionError):
            assemble("../demo-other", "cmo", "marketing-plan", {"../demo-other"})
    def test_role_mismatch(self):
        with self.assertRaises(PermissionError):
            assemble("demo-roofing", "cmo", "finance-review", {"demo-roofing"})
    def test_missing_context(self):
        with self.assertRaises(ValueError):
            assemble("demo-other", "cfo", "finance-review", {"demo-other"})

if __name__ == "__main__":
    unittest.main()
