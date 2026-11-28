import { AuthUserDTO, SyncUserResponse } from '@/interfaces';
import axios from 'axios';

export const authService = {
  syncAndGetCurrentUser: async (): Promise<AuthUserDTO> => {
    const { data } = await axios.get<SyncUserResponse>('/api/auth');
    return data.user;
  },
};
