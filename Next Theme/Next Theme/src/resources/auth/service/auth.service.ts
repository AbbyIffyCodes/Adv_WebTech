export type AuthSession = {
  user: {
    permissions: string[];
    roles: string[];
  };
};

export async function signIn(credentials: {
  identifier: string;
  password: string;
}): Promise<AuthSession> {
  throw new Error(
    "Authentication is not configured yet. Please connect a backend."
  );
}