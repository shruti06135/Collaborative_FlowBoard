const API_URL =
  `${import.meta.env.VITE_API_URL}/api/v1/auth`;
export const signup = async (
  name: string,
  email: string,
  password: string,
  rememberMe: boolean
) => {

  const res = await fetch(
    `${API_URL}/signup`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
        rememberMe,
      }),
    }
  );

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const validationMessage = data.errors?.[0]?.msg;
    throw new Error(
      data.message ||
        validationMessage ||
        "Account creation failed. Please try again."
    );
  }

  return data;
};
export const login = async (
  email: string,
  password: string,
  rememberMe: boolean
) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
      rememberMe,
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};
