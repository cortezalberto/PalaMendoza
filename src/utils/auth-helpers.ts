import { authService } from '@/services/auth.service';

export function requireAuth(): boolean {
  if (!authService.isAuthenticated()) {
    window.location.href = '/login';
    return false;
  }
  return true;
}

export function redirectIfAuthenticated(): void {
  if (authService.isAuthenticated()) {
    const user = authService.getCurrentUser();

    // Redirigir según rol
    switch (user?.rol) {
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
  }
}

export function hasRole(requiredRole: 'ADMIN' | 'GERENTE' | 'EMPLEADO'): boolean {
  const user = authService.getCurrentUser();
  return user?.rol === requiredRole;
}

export function hasAnyRole(roles: Array<'ADMIN' | 'GERENTE' | 'EMPLEADO'>): boolean {
  const user = authService.getCurrentUser();
  return user ? roles.includes(user.rol) : false;
}

export function getUserDisplayName(): string {
  const user = authService.getCurrentUser();
  return user?.nombre || 'Usuario';
}

export function getRoleName(rol: string): string {
  const roles = {
    ADMIN: 'Administrador',
    GERENTE: 'Gerente',
    EMPLEADO: 'Empleado'
  };
  return roles[rol as keyof typeof roles] || rol;
}
