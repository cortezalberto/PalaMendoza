// Servicio mock para simular API REST usando archivos JSON locales
export class MockApiService {
  private static cache = new Map<string, unknown>();

  static async get<T>(endpoint: string): Promise<T> {
    // Simular latencia de red
    await this.delay(300);

    // Revisar cache primero
    if (this.cache.has(endpoint)) {
      return this.cache.get(endpoint) as T;
    }

    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      this.cache.set(endpoint, data);
      return data as T;
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }

  static async post<T>(endpoint: string, data: unknown): Promise<T> {
    await this.delay(500);
    console.log(`POST ${endpoint}:`, data);

    // En un mock, simular que el POST retorna el objeto creado con un ID
    const newItem = { id: Date.now(), ...(data as object) } as T;

    // Actualizar cache si existe
    const baseEndpoint = endpoint.split('?')[0];
    if (this.cache.has(baseEndpoint)) {
      const cached = this.cache.get(baseEndpoint) as unknown[];
      this.cache.set(baseEndpoint, [...cached, newItem]);
    }

    return newItem;
  }

  static async put<T>(endpoint: string, data: unknown): Promise<T> {
    await this.delay(500);
    console.log(`PUT ${endpoint}:`, data);

    // Simular actualización
    return data as T;
  }

  static async delete(endpoint: string): Promise<void> {
    await this.delay(300);
    console.log(`DELETE ${endpoint}`);

    // Limpiar cache relacionado
    this.invalidateCache();
  }

  private static delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static invalidateCache(): void {
    this.cache.clear();
  }
}
