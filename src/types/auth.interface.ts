export interface AuthFormValues {
  name?: string; // необязательное поле, т.к. показывается только при регистрации
  email: string;
  password: string;
}

export interface AuthQuery {}
