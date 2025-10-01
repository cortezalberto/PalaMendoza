export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: {
    id: number;
    email: string;
    nombre: string;
    rol: 'ADMIN' | 'GERENTE' | 'EMPLEADO';
  };
}

export interface AuthUser {
  id: number;
  email: string;
  nombre: string;
  rol: 'ADMIN' | 'GERENTE' | 'EMPLEADO';
}

class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private readonly USER_KEY = 'auth_user';
  private readonly REMEMBER_ME_KEY = 'remember_me';

  async login(credentials: LoginRequest, rememberMe: boolean = false): Promise<LoginResponse> {
    // Simular latencia de red
    await this.delay(800);

    // Mock: validar credenciales (en producción, esto sería una llamada a la API)
    if (credentials.email === 'admin@restaurante.com' && credentials.password === 'admin123') {
      const response: LoginResponse = {
        token: this.generateMockToken(),
        refreshToken: this.generateMockToken(),
        user: {
          id: 1,
          email: credentials.email,
          nombre: 'Administrador',
          rol: 'ADMIN'
        }
      };

      this.saveSession(response, rememberMe);
      return response;
    } else if (credentials.email === 'gerente@restaurante.com' && credentials.password === 'gerente123') {
      const response: LoginResponse = {
        token: this.generateMockToken(),
        refreshToken: this.generateMockToken(),
        user: {
          id: 2,
          email: credentials.email,
          nombre: 'Gerente Regional',
          rol: 'GERENTE'
        }
      };

      this.saveSession(response, rememberMe);
      return response;
    } else {
      throw new Error('Credenciales inválidas');
    }
  }

  async logout(): Promise<void> {
    // Simular llamada a API
    await this.delay(300);

    this.clearSession();
  }

  async refreshToken(): Promise<LoginResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    // Simular llamada a API
    await this.delay(500);

    const user = this.getCurrentUser();
    if (!user) {
      throw new Error('No user found');
    }

    const response: LoginResponse = {
      token: this.generateMockToken(),
      refreshToken: this.generateMockToken(),
      user
    };

    this.saveSession(response, this.isRememberMeEnabled());
    return response;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY) || sessionStorage.getItem(this.TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY) || sessionStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  getCurrentUser(): AuthUser | null {
    const userJson = localStorage.getItem(this.USER_KEY) || sessionStorage.getItem(this.USER_KEY);
    if (!userJson) return null;

    try {
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  }

  private saveSession(response: LoginResponse, rememberMe: boolean): void {
    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem(this.TOKEN_KEY, response.token);
    storage.setItem(this.REFRESH_TOKEN_KEY, response.refreshToken);
    storage.setItem(this.USER_KEY, JSON.stringify(response.user));

    if (rememberMe) {
      localStorage.setItem(this.REMEMBER_ME_KEY, 'true');
    }
  }

  private clearSession(): void {
    // Limpiar ambos storages
    [localStorage, sessionStorage].forEach(storage => {
      storage.removeItem(this.TOKEN_KEY);
      storage.removeItem(this.REFRESH_TOKEN_KEY);
      storage.removeItem(this.USER_KEY);
    });
    localStorage.removeItem(this.REMEMBER_ME_KEY);
  }

  private isRememberMeEnabled(): boolean {
    return localStorage.getItem(this.REMEMBER_ME_KEY) === 'true';
  }

  private generateMockToken(): string {
    return `mock_token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const authService = new AuthService();
