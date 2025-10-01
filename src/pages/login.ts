import { authService } from '@/services/auth.service';
import { notificationService } from '@/components/ui/notification';
import { redirectIfAuthenticated } from '@/utils/auth-helpers';

export class LoginPage {
  private isLoading = false;

  async render(container: HTMLElement): Promise<void> {
    // Redirigir si ya está autenticado
    redirectIfAuthenticated();

    container.innerHTML = `
      <div class="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center px-4">
        <div class="max-w-md w-full">
          <!-- Logo y Título -->
          <div class="text-center mb-8">
            <div class="text-6xl mb-4">🍽️</div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Dashboard Restaurante</h1>
            <p class="text-gray-600">Ingresa tus credenciales para continuar</p>
          </div>

          <!-- Card de Login -->
          <div class="bg-white rounded-lg shadow-xl p-8">
            <form id="login-form" class="space-y-6">
              <!-- Email -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autocomplete="email"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="usuario@restaurante.com"
                />
                <p class="mt-1 text-xs text-red-600 hidden" id="email-error"></p>
              </div>

              <!-- Password -->
              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  autocomplete="current-password"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="••••••••"
                />
                <p class="mt-1 text-xs text-red-600 hidden" id="password-error"></p>
              </div>

              <!-- Recordar sesión -->
              <div class="flex items-center">
                <input
                  type="checkbox"
                  id="remember-me"
                  name="remember-me"
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                  Recordar mi sesión
                </label>
              </div>

              <!-- Botón Submit -->
              <button
                type="submit"
                id="submit-btn"
                class="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors font-medium"
              >
                Iniciar sesión
              </button>
            </form>

            <!-- Credenciales de prueba -->
            <div class="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 class="text-sm font-semibold text-blue-900 mb-2">Credenciales de prueba:</h3>
              <div class="space-y-1 text-xs text-blue-800">
                <p><strong>Admin:</strong> admin@restaurante.com / admin123</p>
                <p><strong>Gerente:</strong> gerente@restaurante.com / gerente123</p>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="text-center mt-6 text-sm text-gray-600">
            <p>Sistema Educativo - Dashboard Administrativo</p>
          </div>
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  private attachEventListeners(): void {
    const form = document.getElementById('login-form') as HTMLFormElement;
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;

    // Validación en tiempo real
    emailInput.addEventListener('blur', () => this.validateEmail(emailInput));
    passwordInput.addEventListener('blur', () => this.validatePassword(passwordInput));

    // Limpiar errores al escribir
    emailInput.addEventListener('input', () => this.clearError('email'));
    passwordInput.addEventListener('input', () => this.clearError('password'));

    // Submit del formulario
    form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  private validateEmail(input: HTMLInputElement): boolean {
    const errorEl = document.getElementById('email-error');
    if (!errorEl) return false;

    if (!input.value) {
      this.showError('email', 'El correo electrónico es requerido');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.value)) {
      this.showError('email', 'Ingresa un correo electrónico válido');
      return false;
    }

    this.clearError('email');
    return true;
  }

  private validatePassword(input: HTMLInputElement): boolean {
    const errorEl = document.getElementById('password-error');
    if (!errorEl) return false;

    if (!input.value) {
      this.showError('password', 'La contraseña es requerida');
      return false;
    }

    if (input.value.length < 6) {
      this.showError('password', 'La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    this.clearError('password');
    return true;
  }

  private showError(field: string, message: string): void {
    const input = document.getElementById(field) as HTMLInputElement;
    const errorEl = document.getElementById(`${field}-error`);

    if (input && errorEl) {
      input.classList.add('border-red-500');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  private clearError(field: string): void {
    const input = document.getElementById(field) as HTMLInputElement;
    const errorEl = document.getElementById(`${field}-error`);

    if (input && errorEl) {
      input.classList.remove('border-red-500');
      errorEl.classList.add('hidden');
    }
  }

  private async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();

    if (this.isLoading) return;

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const rememberMe = (formData.get('remember-me') as string) === 'on';

    // Validar campos
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;

    const isEmailValid = this.validateEmail(emailInput);
    const isPasswordValid = this.validatePassword(passwordInput);

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    // Mostrar loading
    this.setLoading(true);

    try {
      const response = await authService.login({ email, password }, rememberMe);

      notificationService.success(`Bienvenido, ${response.user.nombre}`);

      // Redirigir según rol
      setTimeout(() => {
        switch (response.user.rol) {
          case 'ADMIN':
            window.location.href = '/dashboard';
            break;
          case 'GERENTE':
            window.location.href = '/dashboard';
            break;
          case 'EMPLEADO':
            window.location.href = '/promociones';
            break;
          default:
            window.location.href = '/';
        }
      }, 500);

    } catch (error) {
      console.error('Error en login:', error);
      notificationService.error(error instanceof Error ? error.message : 'Error al iniciar sesión');
      this.setLoading(false);
    }
  }

  private setLoading(loading: boolean): void {
    this.isLoading = loading;
    const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement;

    if (submitBtn) {
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<div class="flex items-center justify-center gap-2"><div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div><span>Iniciando sesión...</span></div>'
        : 'Iniciar sesión';
    }
  }
}
