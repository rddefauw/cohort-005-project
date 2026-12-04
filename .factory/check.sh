#!/usr/bin/env bash
# The software factory's Check recipe: its merge gate. Verify runs this on each PR head, from main's copy of this file,
# inside the Runner, with dependencies already installed and network limited to the npm registry.
set -euo pipefail
npm run typecheck
npm test
