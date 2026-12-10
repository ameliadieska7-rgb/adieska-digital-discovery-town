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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      affiliate_products: {
        Row: {
          affiliate_url: string
          badge: string | null
          category_id: string | null
          cover_url: string
          created_at: string
          description: string | null
          id: string
          name: string
          price: number
          published: boolean
        }
        ComputedFields: never
        Insert: {
          affiliate_url: string
          badge?: string | null
          category_id?: string | null
          cover_url: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          price?: number
          published?: boolean
        }
        Update: {
          affiliate_url?: string
          badge?: string | null
          category_id?: string | null
          cover_url?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          price?: number
          published?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          category_id: string | null
          content: string
          cover_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          published_at: string
          slug: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          content?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published_at?: string
          slug: string
          status?: string
          title: string
        }
        Update: {
          category_id?: string | null
          content?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published_at?: string
          slug?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          scope?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          scope?: string
        }
        Relationships: []
      }
      digital_tools: {
        Row: {
          affiliate_url: string | null
          category_id: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          pricing: string | null
          published: boolean
          sort_order: number
          website_url: string
        }
        ComputedFields: never
        Insert: {
          affiliate_url?: string | null
          category_id?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          pricing?: string | null
          published?: boolean
          sort_order?: number
          website_url: string
        }
        Update: {
          affiliate_url?: string | null
          category_id?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          pricing?: string | null
          published?: boolean
          sort_order?: number
          website_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_tools_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      ebooks: {
        Row: {
          category_id: string | null
          checkout_url: string
          cover_url: string
          created_at: string
          description: string | null
          id: string
          is_free: boolean
          name: string
          price: number
          published: boolean
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          checkout_url: string
          cover_url: string
          created_at?: string
          description?: string | null
          id?: string
          is_free?: boolean
          name: string
          price?: number
          published?: boolean
        }
        Update: {
          category_id?: string | null
          checkout_url?: string
          cover_url?: string
          created_at?: string
          description?: string | null
          id?: string
          is_free?: boolean
          name?: string
          price?: number
          published?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "ebooks_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          checkout_url: string
          cover_url: string
          created_at: string
          description: string | null
          id: string
          is_best_seller: boolean
          is_featured: boolean
          is_free: boolean
          is_new: boolean
          name: string
          price: number
          published: boolean
          target_age: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          checkout_url: string
          cover_url: string
          created_at?: string
          description?: string | null
          id?: string
          is_best_seller?: boolean
          is_featured?: boolean
          is_free?: boolean
          is_new?: boolean
          name: string
          price?: number
          published?: boolean
          target_age?: string | null
        }
        Update: {
          category_id?: string | null
          checkout_url?: string
          cover_url?: string
          created_at?: string
          description?: string | null
          id?: string
          is_best_seller?: boolean
          is_featured?: boolean
          is_free?: boolean
          is_new?: boolean
          name?: string
          price?: number
          published?: boolean
          target_age?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          contact_email: string | null
          hero_description: string | null
          id: number
          instagram_url: string | null
          site_title: string
          tagline: string
          threads_url: string | null
          tiktok_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          hero_description?: string | null
          id?: number
          instagram_url?: string | null
          site_title?: string
          tagline?: string
          threads_url?: string | null
          tiktok_url?: string | null
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          hero_description?: string | null
          id?: number
          instagram_url?: string | null
          site_title?: string
          tagline?: string
          threads_url?: string | null
          tiktok_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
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
    },
  },
} as const
