import {useSyncExternalStore} from 'react';import {StorageService} from '../services/StorageService';
export const useDB=()=>useSyncExternalStore(StorageService.subscribe,StorageService.get);
