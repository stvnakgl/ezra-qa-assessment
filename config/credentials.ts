/**
 * Credentials management for Ezra member portal.
 * 
 * IMPORTANT: This file reads from environment variables only.
 * No hardcoded credentials are committed to the repository.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Copy .env.example to .env
 * 2. Add your credentials to .env:
 *    MEMBER_EMAIL=your_email@example.com
 *    MEMBER_PASSWORD=your_password
 * 3. Never commit .env to version control (already in .gitignore)
 */

export interface Credentials {
  email: string;
  password: string;
}

export function getMemberPortalCredentials(): Credentials {
  const email = process.env.MEMBER_EMAIL;
  const password = process.env.MEMBER_PASSWORD;
  
  if (!email || !password) {
    throw new Error(
      'Missing credentials!\n' +
      'Copy .env.example to .env and set:\n' +
      '  MEMBER_EMAIL=your_email@example.com\n' +
      '  MEMBER_PASSWORD=your_password'
    );
  }
  
  return { email, password };
}

export function validateCredentials(): void {
  // Validation is being handled inside getMemberPortalCredentials()
  getMemberPortalCredentials();
}