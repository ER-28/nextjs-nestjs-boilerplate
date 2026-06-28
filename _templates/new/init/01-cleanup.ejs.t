---
sh: |
  #!/usr/bin/env bash
  set -e

  BASE="<%= cwd %>"

  # Remove auth module if not needed
  <% if (!hasAuth) { %>
  echo "  Removing auth module..."
  rm -rf "$BASE/apps/backend/src/auth"
  rm -rf "$BASE/apps/backend/src/users"
  rm -rf "$BASE/apps/frontend/app/auth"
  rm -rf "$BASE/apps/frontend/lib/auth.tsx"
  rm -rf "$BASE/apps/frontend/app/admin"

  <% if (includeFrontend) { %>
  rm -rf "$BASE/apps/frontend/app/search"
  <% } %>
  <% } %>

  # Remove files module if not needed
  <% if (!hasFileStorage) { %>
  echo "  Removing files module..."
  rm -rf "$BASE/apps/backend/src/files"
  <% } %>

  echo "Cleanup done."
sh_ignore_exit: false
spinner: true
---
