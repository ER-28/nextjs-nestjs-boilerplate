---
sh: |
  echo ""
  echo "  Module created! Register it by adding to apps/backend/src/app.module.ts:"
  echo ""
  echo "    import { <%= hName %>Module } from './<%= namePlural %>/<%= namePlural %>.module';"
  echo ""
  echo "  Add to imports array:"
  echo "    <%= hName %>Module,"
  echo ""
sh_ignore_exit: true
spinner: false
---
