# Contributing

Keep modules independent, art original, UI state textual and keyboard-operable. Use one file per commit and test both gallery and isolated demos.

## Preserve the original interaction

Start with the smallest standalone route and verify the original gallery. For Trip Montage test all three concerns separately: order, preview and viewfinder lock. Test native and pointer lock with a miss or cancellation, and make sure saved order and the last lock stay coherent. For utilities use the documented units, test an invalid edit and a normal one, and compare calculations rather than only the drawing. Test the workbench with keyboard and reduced motion, not just a screenshot.

Keep one meaningful file per commit and update evidence and relevant guides. Share inputs from fictional samples only. Do not run publication to prove a test, change a stable tag, or add external artwork without a rights review. See [Verification](docs/VERIFICATION.md) and [Support](SUPPORT.md).
