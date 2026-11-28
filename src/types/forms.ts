// Form value shapes for the login, signup, and contact forms.
export type LoginValues = {
  email: string;
  password: string;
  remember: boolean;
};

export type SignupValues = {
  name: string;
  email: string;
  password: string;
  terms: boolean;
};

export type ContactValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
