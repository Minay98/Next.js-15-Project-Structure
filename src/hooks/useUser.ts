'use client';
import { useQuery } from '@tanstack/react-query';
import { fetcher } from '@/src/lib/fetcher';
import { User } from '@/src/types/user';

export function useUser() {
  return useQuery<User>({
    queryKey: ['user'],
    queryFn: () => fetcher('/api/hello'),
  });
}
