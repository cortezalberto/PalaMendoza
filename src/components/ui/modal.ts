export type ModalSize = 'small' | 'medium' | 'large' | 'full';

export interface ModalOptions {
  title: string;
  content: string | HTMLElement;
  size?: ModalSize;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  onClose?: () => void;
}

export class Modal {
  private overlay: HTMLDivElement;
  private modalContainer: HTMLDivElement;
  private options: Required<ModalOptions>;

  constructor(options: ModalOptions) {
    this.options = {
      size: 'medium',
      showCloseButton: true,
      closeOnOverlayClick: true,
      closeOnEscape: true,
      onClose: () => {},
      ...options
    };

    this.overlay = this.createOverlay();
    this.modalContainer = this.createModal();
    this.attachEventListeners();
  }

  private createOverlay(): HTMLDivElement {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in';
    return overlay;
  }

  private createModal(): HTMLDivElement {
    const container = document.createElement('div');
    container.className = `modal-container bg-white rounded-lg shadow-2xl ${this.getSizeClasses()} max-h-[90vh] flex flex-col animate-scale-in`;

    container.innerHTML = `
      <div class="modal-header flex items-center justify-between p-6 border-b border-gray-200">
        <h2 class="text-xl font-semibold text-gray-900">${this.options.title}</h2>
        ${this.options.showCloseButton ? `
          <button class="modal-close-btn text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        ` : ''}
      </div>
      <div class="modal-body p-6 overflow-y-auto flex-1">
        <!-- Content will be inserted here -->
      </div>
    `;

    // Insertar contenido
    const body = container.querySelector('.modal-body');
    if (body) {
      if (typeof this.options.content === 'string') {
        body.innerHTML = this.options.content;
      } else {
        body.innerHTML = '';
        body.appendChild(this.options.content);
      }
    }

    return container;
  }

  private getSizeClasses(): string {
    const sizes = {
      small: 'w-full max-w-md',
      medium: 'w-full max-w-2xl',
      large: 'w-full max-w-4xl',
      full: 'w-full max-w-7xl'
    };
    return sizes[this.options.size];
  }

  private attachEventListeners(): void {
    // Cerrar con botón X
    if (this.options.showCloseButton) {
      const closeBtn = this.modalContainer.querySelector('.modal-close-btn');
      closeBtn?.addEventListener('click', () => this.close());
    }

    // Cerrar al hacer click en el overlay
    if (this.options.closeOnOverlayClick) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) {
          this.close();
        }
      });
    }

    // Cerrar con ESC
    if (this.options.closeOnEscape) {
      this.handleEscapeKey = this.handleEscapeKey.bind(this);
      document.addEventListener('keydown', this.handleEscapeKey);
    }
  }

  private handleEscapeKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.close();
    }
  }

  open(): void {
    // Agregar modal al DOM
    this.overlay.appendChild(this.modalContainer);
    document.body.appendChild(this.overlay);

    // Bloquear scroll del body
    document.body.style.overflow = 'hidden';

    // Foco en el modal
    this.modalContainer.focus();
  }

  close(): void {
    // Animación de salida
    this.overlay.classList.remove('animate-fade-in');
    this.overlay.classList.add('animate-fade-out');
    this.modalContainer.classList.remove('animate-scale-in');
    this.modalContainer.classList.add('animate-scale-out');

    // Remover del DOM después de la animación
    setTimeout(() => {
      this.overlay.remove();
      document.body.style.overflow = '';

      // Remover event listener de ESC
      if (this.options.closeOnEscape) {
        document.removeEventListener('keydown', this.handleEscapeKey);
      }

      // Callback
      this.options.onClose();
    }, 300);
  }

  setContent(content: string | HTMLElement): void {
    const body = this.modalContainer.querySelector('.modal-body');
    if (body) {
      if (typeof content === 'string') {
        body.innerHTML = content;
      } else {
        body.innerHTML = '';
        body.appendChild(content);
      }
    }
  }

  setTitle(title: string): void {
    const header = this.modalContainer.querySelector('.modal-header h2');
    if (header) {
      header.textContent = title;
    }
  }
}

// Helper para modales de confirmación
export function confirmModal(options: {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel?: () => void;
}): Modal {
  const {
    title,
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    onConfirm,
    onCancel
  } = options;

  const content = document.createElement('div');
  content.innerHTML = `
    <p class="text-gray-700 mb-6">${message}</p>
    <div class="flex gap-3 justify-end">
      <button class="btn-cancel px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
        ${cancelText}
      </button>
      <button class="btn-confirm px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
        ${confirmText}
      </button>
    </div>
  `;

  const modal = new Modal({
    title,
    content,
    size: 'small',
    closeOnOverlayClick: false
  });

  // Event listeners para botones
  const cancelBtn = content.querySelector('.btn-cancel');
  const confirmBtn = content.querySelector('.btn-confirm');

  cancelBtn?.addEventListener('click', () => {
    modal.close();
    if (onCancel) onCancel();
  });

  confirmBtn?.addEventListener('click', () => {
    modal.close();
    onConfirm();
  });

  return modal;
}
