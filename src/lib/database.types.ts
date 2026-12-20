export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      club_follows: {
        Row: {
          club_id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          club_id: string
          profile_id: string
        }
        Update: {
          club_id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "club_follows_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "club_follows_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clubs: {
        Row: {
          crest_path: string | null
          id: string
          is_launch_club: boolean
          name: string
          short_name: string
        }
        ComputedFields: never
        Insert: {
          crest_path?: string | null
          id: string
          is_launch_club?: boolean
          name: string
          short_name: string
        }
        Update: {
          crest_path?: string | null
          id?: string
          is_launch_club?: boolean
          name?: string
          short_name?: string
        }
        Relationships: []
      }
      corner_seats: {
        Row: {
          corner_id: string
          id: number
          joined_at: string
          left_at: string | null
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          corner_id: string
          id?: never
          joined_at?: string
          left_at?: string | null
          profile_id: string
        }
        Update: {
          corner_id?: string
          id?: never
          joined_at?: string
          left_at?: string | null
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "corner_seats_corner_id_fkey"
            columns: ["corner_id"]
            isOneToOne: false
            referencedRelation: "corner_summaries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corner_seats_corner_id_fkey"
            columns: ["corner_id"]
            isOneToOne: false
            referencedRelation: "corners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corner_seats_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      corners: {
        Row: {
          closed_at: string | null
          created_by: string
          daily_room_name: string | null
          id: string
          invite_token: string | null
          kind: Database["public"]["Enums"]["corner_kind"]
          match_id: string | null
          opened_at: string
          visibility: Database["public"]["Enums"]["corner_visibility"]
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_by: string
          daily_room_name?: string | null
          id?: string
          invite_token?: string | null
          kind?: Database["public"]["Enums"]["corner_kind"]
          match_id?: string | null
          opened_at?: string
          visibility?: Database["public"]["Enums"]["corner_visibility"]
        }
        Update: {
          closed_at?: string | null
          created_by?: string
          daily_room_name?: string | null
          id?: string
          invite_token?: string | null
          kind?: Database["public"]["Enums"]["corner_kind"]
          match_id?: string | null
          opened_at?: string
          visibility?: Database["public"]["Enums"]["corner_visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "corners_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corners_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      matches: {
        Row: {
          away_club_id: string | null
          away_team: string
          competition: Database["public"]["Enums"]["competition"]
          final_whistle_at: string | null
          home_club_id: string | null
          home_team: string
          id: string
          kickoff_at: string
          season: string
          status: Database["public"]["Enums"]["match_status"]
          tv_service: string | null
        }
        ComputedFields: never
        Insert: {
          away_club_id?: string | null
          away_team: string
          competition: Database["public"]["Enums"]["competition"]
          final_whistle_at?: string | null
          home_club_id?: string | null
          home_team: string
          id?: string
          kickoff_at: string
          season?: string
          status?: Database["public"]["Enums"]["match_status"]
          tv_service?: string | null
        }
        Update: {
          away_club_id?: string | null
          away_team?: string
          competition?: Database["public"]["Enums"]["competition"]
          final_whistle_at?: string | null
          home_club_id?: string | null
          home_team?: string
          id?: string
          kickoff_at?: string
          season?: string
          status?: Database["public"]["Enums"]["match_status"]
          tv_service?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "matches_away_club_id_fkey"
            columns: ["away_club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_home_club_id_fkey"
            columns: ["home_club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          adult_confirmed_at: string | null
          created_at: string
          display_name: string | null
          house_rules_accepted_at: string | null
          id: string
          main_club_id: string | null
          photo_url: string | null
        }
        ComputedFields: never
        Insert: {
          adult_confirmed_at?: string | null
          created_at?: string
          display_name?: string | null
          house_rules_accepted_at?: string | null
          id: string
          main_club_id?: string | null
          photo_url?: string | null
        }
        Update: {
          adult_confirmed_at?: string | null
          created_at?: string
          display_name?: string | null
          house_rules_accepted_at?: string | null
          id?: string
          main_club_id?: string | null
          photo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_main_club_id_fkey"
            columns: ["main_club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      corner_summaries: {
        Row: {
          created_by: string | null
          fans: Json | null
          id: string | null
          match_id: string | null
          opened_at: string | null
          seat_count: number | null
          visibility: Database["public"]["Enums"]["corner_visibility"] | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "corners_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corners_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      build_corner: {
        Args: {
          p_match_id: string
          p_visibility?: Database["public"]["Enums"]["corner_visibility"]
        }
        Returns: string
      }
      confirm_consent: { Args: never; Returns: undefined }
      corner_invite_token: { Args: { p_corner_id: string }; Returns: string }
      join_by_invite: { Args: { p_token: string }; Returns: string }
      leave_corner: { Args: { p_corner_id: string }; Returns: undefined }
      pull_up: { Args: { p_corner_id: string }; Returns: string }
      save_clubs: {
        Args: { p_follow_ids?: string[]; p_main_club_id: string }
        Returns: undefined
      }
    }
    Enums: {
      competition: "PL" | "UCL"
      corner_kind: "match" | "news" | "one_to_one" | "pod"
      corner_visibility: "public" | "private"
      match_status: "scheduled" | "live" | "finished" | "postponed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      competition: ["PL", "UCL"],
      corner_kind: ["match", "news", "one_to_one", "pod"],
      corner_visibility: ["public", "private"],
      match_status: ["scheduled", "live", "finished", "postponed"],
    },
  },
} as const
