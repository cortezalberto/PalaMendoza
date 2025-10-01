export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export class Breadcrumb {
  private items: BreadcrumbItem[];

  constructor(items: BreadcrumbItem[]) {
    this.items = items;
  }

  render(): HTMLElement {
    const nav = document.createElement('nav');
    nav.className = 'breadcrumb py-3 px-4 bg-white border-b border-gray-200';
    nav.setAttribute('aria-label', 'Breadcrumb');

    const ol = document.createElement('ol');
    ol.className = 'flex items-center space-x-2 text-sm';

    this.items.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'flex items-center';

      // Agregar separador excepto para el primer elemento
      if (index > 0) {
        const separator = document.createElement('span');
        separator.className = 'mx-2 text-gray-400';
        separator.innerHTML = `
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
          </svg>
        `;
        li.appendChild(separator);
      }

      // Último elemento (actual) no es link
      if (index === this.items.length - 1) {
        const span = document.createElement('span');
        span.className = 'text-gray-900 font-medium';
        span.textContent = item.label;
        li.appendChild(span);
      } else if (item.path) {
        // Elementos anteriores son links
        const link = document.createElement('a');
        link.href = item.path;
        link.className = 'text-primary-600 hover:text-primary-800 hover:underline';
        link.textContent = item.label;
        link.onclick = (e) => {
          e.preventDefault();
          (window as any).router?.navigate(item.path!);
        };
        li.appendChild(link);
      } else {
        // Sin path
        const span = document.createElement('span');
        span.className = 'text-gray-600';
        span.textContent = item.label;
        li.appendChild(span);
      }

      ol.appendChild(li);
    });

    nav.appendChild(ol);
    return nav;
  }

  static create(items: BreadcrumbItem[]): HTMLElement {
    const breadcrumb = new Breadcrumb(items);
    return breadcrumb.render();
  }
}
