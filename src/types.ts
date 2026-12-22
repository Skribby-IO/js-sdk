export type BotService = 'gmeet' | 'teams' | 'zoom';

export type SkribbyRegion = 'eu' | 'jp';

export type RecordingStartMode = 'automatic' | 'manual';

export type BotStatus =
  | 'scheduled'
  | 'booting'
  | 'joining'
  | 'waiting_to_record'
  | 'breakout_waiting_room'
  | 'recording'
  | 'processing'
  | 'transcribing'
  | 'leaving'
  | 'finished'
  | 'not_admitted'
  | 'auth_required'
  | 'invalid_credentials'
  | 'failed';

export type ApiStopReason =
  // Stop reasons for 'not_admitted' status
  | 'invalid_meeting_url'
  | 'waiting_room_timeout'
  | 'manually_stopped'
  | 'call_already_finished'
  | 'request_denied'
  | 'host_in_another_meeting'
  | 'recording_start_timeout'
  | 'breakout_room_timeout'
  | 'breakout_room_denied'
  // Stop reasons for 'finished' status
  | 'meeting_ended'
  | 'last_person_detected'
  | 'silence_detection_triggered'
  | 'kicked';

/** @deprecated Use the lowercase API stop-reason literals instead. */
export type LegacyStopReason =
  // Stop reasons for 'not_admitted' status
  | 'INVALID_MEETING_URL'
  | 'WAITING_ROOM_TIMEOUT'
  | 'MANUALLY_STOPPED'
  | 'CALL_ALREADY_FINISHED'
  | 'REQUEST_DENIED'
  | 'HOST_IN_ANOTHER_MEETING'
  | 'RECORDING_START_TIMEOUT'
  | 'BREAKOUT_ROOM_TIMEOUT'
  | 'BREAKOUT_ROOM_DENIED'
  // Stop reasons for 'finished' status
  | 'MEETING_ENDED'
  | 'LAST_PERSON_DETECTED'
  | 'SILENCE_DETECTION_TRIGGERED'
  | 'KICKED';

export type StopReason = ApiStopReason | LegacyStopReason;
// Note: 'manually_stopped' and 'MANUALLY_STOPPED' can appear for both statuses.

export type TranscriptionModelKey =
  | 'none'
  | 'groq/whisper-large-v3-turbo'
  | 'groq/whisper-large-v3'
  // Deprecated legacy alias for 'groq/whisper-large-v3-turbo'.
  | 'openai/whisper-large-v3'
  | 'openai/gpt-4o-mini-transcribe'
  | 'openai/gpt-4o-transcribe'
  | 'openai/gpt-4o-transcribe-diarize'
  | 'google/chirp-3'
  | 'google/chirp-3-realtime'
  | 'aws/transcribe'
  | 'aws/transcribe-streaming'
  | 'soniox/stt-async-v4'
  | 'soniox/stt-async-v5'
  | 'soniox/stt-async-v6'
  | 'soniox/stt-rt-v4'
  | 'soniox/stt-rt-v5'
  | 'soniox/stt-rt-v6'
  | 'assemblyai/universal-2'
  | 'assemblyai/universal-3-5-pro'
  // Deprecated compatibility alias; the platform routes this to 'assemblyai/universal-3-5-pro'.
  | 'assemblyai/universal-3-pro'
  | 'assemblyai/universal-streaming'
  | 'assemblyai/universal-3-pro-streaming'
  | 'deepgram/nova-2'
  | 'deepgram/nova-2-realtime'
  | 'deepgram/nova-3-multilingual'
  | 'deepgram/nova-3-multilingual-realtime'
  | 'speechmatics/batch-standard'
  | 'speechmatics/realtime-standard'
  | 'revai/reverb-foreign-language'
  | 'elevenlabs/scribe-v1'
  | 'elevenlabs/scribe-v2'
  | 'elevenlabs/scribe-v2-realtime'
  | 'gladia/async'
  | 'gladia/realtime'
  | 'mistral/voxtral-mini-2'
  | 'mistral/voxtral-mini-transcribe-realtime-2602'
  | 'xai/speech-to-text'
  | 'soniox/latest'
  | 'soniox/latest-realtime';

export type TranscriptionModel =
  | TranscriptionModelKey
  | 'whisper'
  | 'assembly-ai-realtime'
  | 'deepgram'
  | 'deepgram-v3'
  | 'assembly-ai'
  | 'speechmatics'
  | 'rev-ai'
  | 'elevenlabs'
  | 'deepgram-realtime'
  | 'deepgram-realtime-v3'
  | 'speechmatics-realtime'
  | 'soniox'
  | 'soniox-realtime'
  | 'gladia'
  | 'gladia-realtime'
  | 'elevenlabs-realtime-v2'
  | 'elevenlabs-v2'
  | 'gpt-4o-mini-transcribe'
  | 'gpt-4o-transcribe'
  | (string & {});

export type CreateMeetingBotOptions = {
  transcription_model: TranscriptionModel;
  transcription_credentials?: string; // UUID for BYOK (bring your own key)
  service: BotService;
  meeting_url: string;
  bot_name: string;
  bot_avatar_file?: File;
  bot_avatar_url?: string;
  time_limit?: number; // in seconds
  video?: boolean;
  lang?: string;
  webhook_url?: string;
  store_recording_for_1_year?: boolean;
  scheduled_start_time?: Date;
  profanity_filter?: boolean;
  initial_chat_message?: string;
  custom_vocabulary?: string[];
  custom_metadata?: Record<string, string>; // max 50 keys, values up to 500 chars
  /**
   * Enable Realtime features: meeting events, control actions, and raw audio over WebSockets.
   * The `realtime_audio` name is retained for API compatibility.
   */
  realtime_audio?: boolean;
  /** Manual mode requires a realtime transcription model or `realtime_audio: true`. */
  recording_start_mode?: RecordingStartMode;
  stop_options?: StopOptions;
  authentication?: {
    account_id?: string;
    zoom_zak_token?: string;
    /** Optional Zoom guest email (max 254 characters) for required prejoin email fields. Does not guarantee admission. */
    email?: string;
    always_authenticate?: boolean;
  };
};

export type UpdateMeetingBotOptions = {
  meeting_url?: string;
  bot_name?: string;
  bot_avatar_file?: File;
  bot_avatar_url?: string;
  time_limit?: number; // in seconds
  video?: boolean;
  lang?: string;
  webhook_url?: string;
  store_recording_for_1_year?: boolean;
  scheduled_start_time?: Date;
  profanity_filter?: boolean;
  initial_chat_message?: string;
  transcription_model?: TranscriptionModel;
  transcription_credentials?: string; // UUID for BYOK (bring your own key)
  custom_vocabulary?: string[];
  custom_metadata?: Record<string, string> | null; // max 50 keys, values up to 500 chars; null clears metadata
  /**
   * Enable or disable Realtime features. A manual recording bot cannot disable this
   * unless it is also using a realtime transcription model.
   */
  realtime_audio?: boolean;
  /** Manual mode requires a realtime transcription model or `realtime_audio: true`. */
  recording_start_mode?: RecordingStartMode;
  stop_options?: StopOptions;
  authentication?: {
    account_id?: string;
    zoom_zak_token?: string;
    /** Optional Zoom guest email (max 254 characters) for required prejoin email fields. Does not guarantee admission. */
    email?: string;
    always_authenticate?: boolean;
  };
};

export type StopOptions = {
  time_limit?: number; // in minutes (max 240)
  recording_start_timeout?: number; // in minutes (1-60, default 15)
  waiting_room_timeout?: number; // in minutes (1-60, default 10)
  breakout_room_timeout?: number; // in minutes (1-60, default 10)
  empty_meeting_timeout?: number; // in minutes (0-60, default 10, 0 disables)
  last_person_detection?: number; // in minutes (0-60, default 2, 0 disables)
  silence_detection?: number; // in minutes (0-60, 0 disables)
};

export type TranscriptSegment = {
  start?: number;
  end?: number;
  speaker?: number | string;
  speaker_name?: null | string;
  potential_speaker_names?:
    | null
    | {
        name: string;
        confidence: number;
      }[];
  confidence?: number;
  transcript: string;
  utterances?: {
    start: number;
    end: number;
    speaker: number;
    confidence: number;
    transcript: string;
    words: {
      start: number;
      end: number;
      speaker: number;
      confidence: number;
      word: string;
    }[];
  };
};

export type ParticipantStateEventType =
  | 'left'
  | 'rejoined'
  | 'muted'
  | 'unmuted'
  | 'camera-on'
  | 'camera-off'
  | 'started-screenshare'
  | 'stopped-screenshare';

export type ParticipantEventType =
  | 'started-speaking'
  | 'stopped-speaking'
  | ParticipantStateEventType;

export type ParticipantEvent = {
  type: ParticipantEventType;
  timestamp: number;
};

export type ParticipantMicrophoneState = 'muted' | 'unmuted' | 'unknown';
export type ParticipantCameraState = 'on' | 'off' | 'unknown';
export type ParticipantScreenshareState = 'sharing' | 'not-sharing' | 'unknown';

export type ParticipantState = {
  active: boolean;
  microphone: ParticipantMicrophoneState;
  camera: ParticipantCameraState;
  screenshare: ParticipantScreenshareState;
};

export type ParticipantPresenceInterval = {
  joined_at: number;
  left_at?: number;
};

export type Participant = {
  name: string;
  avatar: null | string;
  first_seen_at: null | string;
  last_seen_at?: number;
  left_at?: number;
  presence_intervals?: ParticipantPresenceInterval[];
  events?: ParticipantEvent[];
};

export type ParticipantEventData = Omit<ParticipantEvent, 'timestamp'> & {
  timestamp: Date | null;
};

export type ParticipantPresenceIntervalData = {
  joined_at: Date;
  left_at?: Date;
};

export type ParticipantData = Omit<
  Participant,
  'first_seen_at' | 'last_seen_at' | 'left_at' | 'presence_intervals' | 'events'
> & {
  first_seen_at: Date | null;
  last_seen_at?: Date;
  left_at?: Date;
  presence_intervals?: ParticipantPresenceIntervalData[];
  events?: ParticipantEventData[];
};

export type MeetingBotApiData = {
  id: string;
  status: BotStatus;
  recording_start_mode: RecordingStartMode;
  service: BotService;
  scheduled_for: null | string;
  time_limit: null | number; // deprecated
  stop_options?: StopOptions;
  bot_name: string;
  bot_avatar: null | string;
  meeting_url: string;
  webhook_url: null | string;
  recording_url: null | string;
  recording_available_until: null | string;
  websocket_url: null | string;
  websocket_read_only_url: null | string;
  websocket_audio_url: null | string;
  video: boolean;
  lang: null | string;
  detected_lang: null | string;
  transcription_model: TranscriptionModel;
  transcription_model_key?: TranscriptionModelKey;
  profanity_filter: boolean;
  custom_vocabulary?: string[];
  custom_metadata: Record<string, string>; // empty object when unset
  created_at: null | string;
  finished_at: null | string;
  stop_reason?: StopReason; // Present when status is 'finished' or 'not_admitted'
  transcript: TranscriptSegment[];
  participants: Participant[];
  events: ((StatusUpdateEvent | ChatMessageEvent) & {
    created_at: null | string;
  })[];
};

export type MeetingBotData = Omit<MeetingBotApiData, 'participants'> & {
  created_at: Date | null;
  scheduled_for: Date | null;
  finished_at: Date | null;
  recording_available_until: Date | null;
  custom_metadata: Record<string, string>;
  participants: ParticipantData[];
  events: (MeetingBotApiData['events'][0] & {
    created_at: Date | null;
  })[];
};

export type MeetingBotPricingBase = {
  rate_per_hour: number;
};

export type MeetingBotPricingTranscription = {
  model: TranscriptionModel | (string & {});
  model_key?: TranscriptionModelKey;
  rate_per_hour: number;
  byok: boolean;
};

export type MeetingBotPricingAddon = {
  name: string;
  rate_per_hour: number;
};

export type MeetingBotPricingTotal = {
  rate_per_hour: number;
  amount: number | null;
};

export type MeetingBotPricingData = {
  id: string;
  currency: 'USD' | (string & {});
  base: MeetingBotPricingBase;
  transcription: MeetingBotPricingTranscription;
  addons: MeetingBotPricingAddon[];
  total: MeetingBotPricingTotal;
};

export type ReservedCapacityData = {
  reserved: number;
  available: number;
};

export type StatusUpdateEvent = {
  event: 'status_update';
  data: {
    old_status: BotStatus;
    new_status: BotStatus;
  };
};

export type ChatMessageEvent = {
  event: 'chat_message';
  data: {
    id?: string;
    parent_id?: string | null;
    content: string;
    username: string;
  };
};

export type RealtimeTranscriptWord = {
  word: string;
  start: number;
  end: number;
};

export type RealtimeTranscriptSpeakingParticipant = {
  participant_id: string;
  participant_name: string;
  overlap: number; // 0-1 share of the segment's duration
};

export type RealtimeTranscriptSegment = {
  transcript: string;
  start: number;
  end: number;
  speaker: number;
  speaker_name: string | null;
  words?: RealtimeTranscriptWord[];
  speaking_participants?: RealtimeTranscriptSpeakingParticipant[]; // sorted by overlap, highest first
};

export type RealtimeParticipantStateEventName =
  | 'participant-left'
  | 'participant-rejoined'
  | 'participant-muted'
  | 'participant-unmuted'
  | 'participant-camera-on'
  | 'participant-camera-off'
  | 'participant-started-screenshare'
  | 'participant-stopped-screenshare';

export type RealtimeParticipantEventName =
  | 'participant-tracked'
  | 'started-speaking'
  | 'stopped-speaking'
  | RealtimeParticipantStateEventName;

export type RealtimeParticipantEvent = {
  participantId: string;
  participantName: string;
  timestamp: number;
  state?: ParticipantState;
  lastSeenAt?: number;
};

export type RealtimeParticipantStateEvent = RealtimeParticipantEvent;

export type RealtimeParticipant = Omit<RealtimeParticipantEvent, 'state'> & {
  state: ParticipantState;
};

export type RealtimeChatMessage = {
  id?: string;
  parent_id?: string | null;
  username: string;
  content: string;
  user_avatar?: string | null;
};

export type RealtimeEventMap = {
  raw: any;
  ping: undefined;
  connected: {
    transcripts: RealtimeTranscriptSegment[];
    participants: RealtimeParticipant[];
    chat_messages: RealtimeChatMessage[];
    status: BotStatus | null;
  };
  start: undefined;
  ts: RealtimeTranscriptSegment;
  'chat-message': RealtimeChatMessage;
  'participant-tracked': RealtimeParticipantEvent;
  'status-update': {
    old_status: BotStatus;
    new_status: BotStatus;
    stop_reason?: StopReason;
  };
  'started-speaking': RealtimeParticipantEvent;
  'stopped-speaking': RealtimeParticipantEvent;
  'recording-started': {
    started_at: number;
  };
  stop: undefined;
  error: {
    message: string;
  };
  audio: Buffer; // 16-bit PCM at 16kHz sample rate
} & Record<RealtimeParticipantStateEventName, RealtimeParticipantStateEvent>;

export type RealtimeActionMap = {
  'chat-message': {
    content: string;
    reply_to_message?: string | null;
  };
  'change-avatar': {
    avatar_url: string;
  };
  'start-recording': undefined;
  stop: undefined;
};

// Recording Types

export type RecordingStatus = 'transcribing' | 'finished' | 'failed';

export type CreateRecordingOptions =
  | {
      // Option 1: Upload via URL
      recording_url: string;
      transcription_model: TranscriptionModel;
      transcription_credentials?: string; // UUID for BYOK
      lang?: string;
      profanity_filter?: boolean;
      custom_vocabulary?: string[];
      webhook_url?: string;
      store_recording_for_1_year?: boolean;
    }
  | {
      // Option 2: Re-transcribe from meeting bot
      meeting_bot_id: string;
      transcription_model?: TranscriptionModel;
      transcription_credentials?: string; // UUID for BYOK
      lang?: string;
      profanity_filter?: boolean;
      custom_vocabulary?: string[];
      webhook_url?: string;
      store_recording_for_1_year?: boolean;
    };

export type RecordingApiData = {
  id: string;
  status: RecordingStatus;
  webhook_url: null | string;
  recording_url: null | string;
  recording_available_until: null | string;
  transcription_model: TranscriptionModel;
  transcription_model_key?: TranscriptionModelKey;
  lang: null | string;
  detected_lang: null | string;
  profanity_filter: boolean;
  custom_vocabulary?: string[];
  created_at: null | string;
  transcript: TranscriptSegment[];
  events: {
    event: string;
    data: Record<string, unknown>;
    created_at: null | string;
  }[];
};

export type RecordingData = RecordingApiData & {
  created_at: Date | null;
  recording_available_until: Date | null;
  events: {
    event: string;
    data: Record<string, unknown>;
    created_at: Date | null;
  }[];
};
