export class DateHelpers {
  static formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  static formatTime(timeString: string): string {
    return timeString;
  }

  static formatDateTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('es-AR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  static isVigente(fechaDesde: string, fechaHasta: string): boolean {
    const ahora = new Date();
    const desde = new Date(fechaDesde);
    const hasta = new Date(fechaHasta);
    return ahora >= desde && ahora <= hasta;
  }

  static getEstadoBadge(fechaDesde: string, fechaHasta: string): string {
    const ahora = new Date();
    const desde = new Date(fechaDesde);
    const hasta = new Date(fechaHasta);

    if (ahora >= desde && ahora <= hasta) {
      return '<span class="badge-green">Vigente</span>';
    } else if (ahora < desde) {
      return '<span class="badge-blue">Futura</span>';
    } else {
      return '<span class="badge-red">Vencida</span>';
    }
  }
}
