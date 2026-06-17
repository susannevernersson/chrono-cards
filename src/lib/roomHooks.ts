import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { roomRepository, type CreateRoomInput, type JoinRoomInput, type SubmitTimelineInput } from './roomRepository';

export function useRoom(roomCode?: string) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ['room', roomCode],
    enabled: Boolean(roomCode),
    queryFn: () => roomRepository.getRoom(roomCode ?? ''),
  });

  useEffect(() => {
    if (!roomCode) return undefined;
    return roomRepository.subscribeToRoom(roomCode, (room) => {
      queryClient.setQueryData(['room', roomCode], room);
    });
  }, [queryClient, roomCode]);

  return query;
}

export function useCreateRoom() {
  return useMutation({
    mutationFn: (input: CreateRoomInput) => roomRepository.createRoom(input),
  });
}

export function useJoinRoom() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: JoinRoomInput) => roomRepository.joinRoom(input),
    onSuccess: ({ room }) => queryClient.setQueryData(['room', room.code], room),
  });
}

export function useStartRound(roomCode: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => roomRepository.startRound(roomCode),
    onSuccess: (room) => queryClient.setQueryData(['room', roomCode], room),
  });
}

export function useRevealRoom(roomCode: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => roomRepository.revealRoom(roomCode),
    onSuccess: (room) => queryClient.setQueryData(['room', roomCode], room),
  });
}

export function useSubmitTimeline(roomCode: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<SubmitTimelineInput, 'roomCode'>) => roomRepository.submitTimeline({ ...input, roomCode }),
    onSuccess: (room) => queryClient.setQueryData(['room', roomCode], room),
  });
}
