export interface LocationOption {
  id: number;
  name: string;
}

export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
  country_id: number;
  state_id: number;
  city_id: number;
}

export interface User {
  id: number;
  full_name: string;
  email: string;
  country_id: number;
  state_id: number;
  city_id: number;
  is_active: boolean;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
