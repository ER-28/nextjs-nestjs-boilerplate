export const roleOptions = [
  { value: 'member', label: 'Member' },
  { value: 'contributor', label: 'Contributor' },
  { value: 'moderator', label: 'Moderator' },
  { value: 'admin', label: 'Admin' },
  { value: 'superadmin', label: 'Super Admin' },
];

export const roleLabels: Record<string, string> = Object.fromEntries(
  roleOptions.map((r) => [r.value, r.label]),
);

export const DEFAULT_PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 20;
