let counter = Date.now();

export interface MemberInfo {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  phone?: string;
}

export function buildMember(overrides?: Partial<MemberInfo>): MemberInfo {
  const id = ++counter;
  return {
    firstName: 'Test',
    lastName: `User${id}`,
    email: `testuser+${id}@mailinator.com`,
    dateOfBirth: '01/15/1985',
    phone: '3125550100',
    ...overrides,
  };
}