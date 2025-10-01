export class LoadingComponent {
  static create(): HTMLElement {
    const loading = document.createElement('div');
    loading.className = 'flex items-center justify-center p-8';
    loading.innerHTML = `
      <div class="flex flex-col items-center gap-4">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p class="text-gray-600">Cargando...</p>
      </div>
    `;
    return loading;
  }

  static createInline(text: string = 'Cargando...'): HTMLElement {
    const loading = document.createElement('div');
    loading.className = 'flex items-center gap-2 text-gray-600';
    loading.innerHTML = `
      <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
      <span class="text-sm">${text}</span>
    `;
    return loading;
  }
}
