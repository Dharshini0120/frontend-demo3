export type PortalType = 'user' | 'admin';
export type StorageType = 'localStorage' | 'sessionStorage';

class LocalAuthStorage {
  private getTokenKey(portal: PortalType): string {
    return `${portal}_portal_token`;
  }

  private getStorage(type: StorageType): Storage {
    return type === 'localStorage' ? localStorage : sessionStorage;
  }

  setToken(token: string, portal: PortalType, storageType: StorageType = 'localStorage'): void {
    if (typeof window === 'undefined') return;
    
    const key = this.getTokenKey(portal);
    const storage = this.getStorage(storageType);
    storage.setItem(key, token);
  }

  getToken(portal: PortalType, storageType: StorageType = 'localStorage'): string | null {
    if (typeof window === 'undefined') return null;
    
    const key = this.getTokenKey(portal);
    const storage = this.getStorage(storageType);
    return storage.getItem(key);
  }

  removeToken(portal: PortalType, storageType: StorageType = 'localStorage'): void {
    if (typeof window === 'undefined') return;
    
    const key = this.getTokenKey(portal);
    const storage = this.getStorage(storageType);
    storage.removeItem(key);
  }

  clearAllTokens(): void {
    if (typeof window === 'undefined') return;
    
    this.removeToken('user', 'localStorage');
    this.removeToken('admin', 'localStorage');
    this.removeToken('user', 'sessionStorage');
    this.removeToken('admin', 'sessionStorage');
  }
}

export const localAuthStorage = new LocalAuthStorage();