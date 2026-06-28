---
inject: true
to: apps/frontend/lib/types.ts
append: true
---
export interface <%= hName %>Item {
  _id: string;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
