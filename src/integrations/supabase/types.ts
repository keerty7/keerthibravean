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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      guests: {
        Row: {
          created_at: string
          email: string | null
          first_name: string
          group_name: string | null
          guest_type: Database["public"]["Enums"]["guest_type"]
          id: string
          invitation_code: string | null
          invitation_sent: boolean
          invited_to_ceremony: boolean
          invited_to_reception: boolean
          is_primary_contact: boolean
          last_name: string
          max_additional_guests: number
          notes: string | null
          phone: string | null
          side: Database["public"]["Enums"]["guest_side"] | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          first_name: string
          group_name?: string | null
          guest_type?: Database["public"]["Enums"]["guest_type"]
          id?: string
          invitation_code?: string | null
          invitation_sent?: boolean
          invited_to_ceremony?: boolean
          invited_to_reception?: boolean
          is_primary_contact?: boolean
          last_name: string
          max_additional_guests?: number
          notes?: string | null
          phone?: string | null
          side?: Database["public"]["Enums"]["guest_side"] | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string
          group_name?: string | null
          guest_type?: Database["public"]["Enums"]["guest_type"]
          id?: string
          invitation_code?: string | null
          invitation_sent?: boolean
          invited_to_ceremony?: boolean
          invited_to_reception?: boolean
          is_primary_contact?: boolean
          last_name?: string
          max_additional_guests?: number
          notes?: string | null
          phone?: string | null
          side?: Database["public"]["Enums"]["guest_side"] | null
          updated_at?: string
        }
        Relationships: []
      }
      reception_seating: {
        Row: {
          guest_name: string
          id: string
          normalized_name: string
          source_key: string
          table_number: number
          updated_at: string
        }
        Insert: {
          guest_name: string
          id?: string
          normalized_name: string
          source_key: string
          table_number: number
          updated_at?: string
        }
        Update: {
          guest_name?: string
          id?: string
          normalized_name?: string
          source_key?: string
          table_number?: number
          updated_at?: string
        }
        Relationships: []
      }
      rsvp_members: {
        Row: {
          attending_ceremony: string | null
          attending_reception: string | null
          corrected_name: string | null
          dietary_restrictions: string | null
          guest_id: string | null
          id: string
          meal_preference: string | null
          name: string
          owner_guest_id: string | null
          rsvp_id: string
        }
        Insert: {
          attending_ceremony?: string | null
          attending_reception?: string | null
          corrected_name?: string | null
          dietary_restrictions?: string | null
          guest_id?: string | null
          id?: string
          meal_preference?: string | null
          name: string
          owner_guest_id?: string | null
          rsvp_id: string
        }
        Update: {
          attending_ceremony?: string | null
          attending_reception?: string | null
          corrected_name?: string | null
          dietary_restrictions?: string | null
          guest_id?: string | null
          id?: string
          meal_preference?: string | null
          name?: string
          owner_guest_id?: string | null
          rsvp_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rsvp_members_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rsvp_members_owner_guest_id_fkey"
            columns: ["owner_guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rsvp_members_rsvp_id_fkey"
            columns: ["rsvp_id"]
            isOneToOne: false
            referencedRelation: "rsvps"
            referencedColumns: ["id"]
          },
        ]
      }
      rsvps: {
        Row: {
          attending_ceremony: string | null
          attending_reception: string | null
          dietary_restrictions: string | null
          email: string
          first_name: string
          guest_count: number
          guest_id: string | null
          id: string
          invitation_code: string | null
          invitation_sent: boolean
          last_name: string
          meal_preference: string | null
          notes: string | null
          phone: string | null
          submitted_at: string
        }
        Insert: {
          attending_ceremony?: string | null
          attending_reception?: string | null
          dietary_restrictions?: string | null
          email: string
          first_name: string
          guest_count?: number
          guest_id?: string | null
          id?: string
          invitation_code?: string | null
          invitation_sent?: boolean
          last_name: string
          meal_preference?: string | null
          notes?: string | null
          phone?: string | null
          submitted_at?: string
        }
        Update: {
          attending_ceremony?: string | null
          attending_reception?: string | null
          dietary_restrictions?: string | null
          email?: string
          first_name?: string
          guest_count?: number
          guest_id?: string | null
          id?: string
          invitation_code?: string | null
          invitation_sent?: boolean
          last_name?: string
          meal_preference?: string | null
          notes?: string | null
          phone?: string | null
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rsvps_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      guest_side: "bride" | "groom"
      guest_type: "wedding" | "reception"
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
      app_role: ["admin", "user"],
      guest_side: ["bride", "groom"],
      guest_type: ["wedding", "reception"],
    },
  },
} as const
