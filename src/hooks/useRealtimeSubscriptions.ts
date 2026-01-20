import { useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface RealtimeCallbacks {
  onNewMessage?: (payload: any) => void;
  onNewPost?: (payload: any) => void;
  onNewComment?: (payload: any) => void;
  onNewLike?: (payload: any) => void;
  onNewNotification?: (payload: any) => void;
  onKinUpdate?: (payload: any) => void;
  onAppointmentUpdate?: (payload: any) => void;
  onConversationUpdate?: (payload: any) => void;
  onMoodUpdate?: (payload: any) => void;
}

export const useRealtimeSubscriptions = (
  userId: string | undefined,
  callbacks: RealtimeCallbacks = {}
) => {
  useEffect(() => {
    if (!userId) return;

    const channels: any[] = [];

    // 1. Messages - Real-time chat
    const messagesChannel = supabase
      .channel('messages-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          callbacks.onNewMessage?.(payload.new);
        }
      )
      .subscribe();
    channels.push(messagesChannel);

    // 2. Conversations - Conversation list updates
    const conversationsChannel = supabase
      .channel('conversations-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations',
        },
        (payload) => {
          callbacks.onConversationUpdate?.(payload);
        }
      )
      .subscribe();
    channels.push(conversationsChannel);

    // 3. Posts - New posts in feed
    const postsChannel = supabase
      .channel('posts-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'posts',
        },
        (payload) => {
          callbacks.onNewPost?.(payload.new);
        }
      )
      .subscribe();
    channels.push(postsChannel);

    // 4. Comments - Real-time comments
    const commentsChannel = supabase
      .channel('comments-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'comments',
        },
        (payload) => {
          callbacks.onNewComment?.(payload.new);
        }
      )
      .subscribe();
    channels.push(commentsChannel);

    // 5. Post Likes - Live like updates
    const likesChannel = supabase
      .channel('likes-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'post_likes',
        },
        (payload) => {
          callbacks.onNewLike?.(payload);
        }
      )
      .subscribe();
    channels.push(likesChannel);

    // 6. Notifications - Instant notifications
    const notificationsChannel = supabase
      .channel('notifications-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          callbacks.onNewNotification?.(payload.new);
        }
      )
      .subscribe();
    channels.push(notificationsChannel);

    // 7. Kins - Friend requests
    const kinsChannel = supabase
      .channel('kins-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'kins',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          callbacks.onKinUpdate?.(payload);
        }
      )
      .subscribe();
    channels.push(kinsChannel);

    // 8. Appointments - Appointment updates
    const appointmentsChannel = supabase
      .channel('appointments-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          callbacks.onAppointmentUpdate?.(payload);
        }
      )
      .subscribe();
    channels.push(appointmentsChannel);

    // 9. Mood Entries - Shared mood tracking
    const moodsChannel = supabase
      .channel('moods-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'mood_entries',
        },
        (payload) => {
          callbacks.onMoodUpdate?.(payload.new);
        }
      )
      .subscribe();
    channels.push(moodsChannel);

    // 10. Conversation Participants - Join/leave updates
    const participantsChannel = supabase
      .channel('participants-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversation_participants',
        },
        (payload) => {
          callbacks.onConversationUpdate?.(payload);
        }
      )
      .subscribe();
    channels.push(participantsChannel);

    // Cleanup on unmount
    return () => {
      channels.forEach((channel) => {
        supabase.removeChannel(channel);
      });
    };
  }, [userId, callbacks]);

  return { supabase };
};
