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
      agent_decisions: {
        Row: {
          agent_id: string
          created_at: string
          decision: string
          id: string
          input_event_id: number
          input_hash: string
          is_demo: boolean
          output_hash: string
          project_id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          decision: string
          id?: string
          input_event_id: number
          input_hash: string
          is_demo?: boolean
          output_hash: string
          project_id: string
          reason: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          decision?: string
          id?: string
          input_event_id?: number
          input_hash?: string
          is_demo?: boolean
          output_hash?: string
          project_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_decisions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "autonomous_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_decisions_input_event_id_fkey"
            columns: ["input_event_id"]
            isOneToOne: false
            referencedRelation: "venture_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_decisions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "agent_decisions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      autonomous_agents: {
        Row: {
          agent_role: Database["public"]["Enums"]["apex_agent_role"]
          id: string
          is_demo: boolean
          last_heartbeat: string | null
          permissions_scope: NonNullable<Json>
          status: Database["public"]["Enums"]["apex_agent_status"]
          venture_id: string
        }
        ComputedFields: never
        Insert: {
          agent_role: Database["public"]["Enums"]["apex_agent_role"]
          id?: string
          is_demo?: boolean
          last_heartbeat?: string | null
          permissions_scope?: NonNullable<Json>
          status?: Database["public"]["Enums"]["apex_agent_status"]
          venture_id: string
        }
        Update: {
          agent_role?: Database["public"]["Enums"]["apex_agent_role"]
          id?: string
          is_demo?: boolean
          last_heartbeat?: string | null
          permissions_scope?: NonNullable<Json>
          status?: Database["public"]["Enums"]["apex_agent_status"]
          venture_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "autonomous_agents_venture_id_fkey"
            columns: ["venture_id"]
            isOneToOne: false
            referencedRelation: "venture_formations"
            referencedColumns: ["id"]
          },
        ]
      }
      autonomous_matches: {
        Row: {
          builder_id: string
          project_id: string
          score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          project_id: string
          score: number
          updated_at?: string
        }
        Update: {
          builder_id?: string
          project_id?: string
          score?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "autonomous_matches_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "autonomous_matches_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "autonomous_matches_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_endorsements: {
        Row: {
          author_id: string
          created_at: string
          id: string
          request_id: string
          skill: string
          subject_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          id?: string
          request_id: string
          skill: string
          subject_id: string
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: string
          request_id?: string
          skill?: string
          subject_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_endorsements_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builder_endorsements_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "connect_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builder_endorsements_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_invites: {
        Row: {
          builder_id: string
          created_at: string
          id: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          id?: string
          project_id: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_invites_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builder_invites_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "builder_invites_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_passports: {
        Row: {
          contribution_graph: NonNullable<Json>
          headline: string
          is_demo: boolean
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          contribution_graph?: NonNullable<Json>
          headline?: string
          is_demo?: boolean
          user_id: string
          username: string
        }
        Update: {
          contribution_graph?: NonNullable<Json>
          headline?: string
          is_demo?: boolean
          user_id?: string
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_passports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_preferences: {
        Row: {
          available: boolean
          digest_email: string | null
          last_digest_at: string | null
          master_pitch: string | null
          master_role: string | null
          user_id: string
          weekly_digest: boolean
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          digest_email?: string | null
          last_digest_at?: string | null
          master_pitch?: string | null
          master_role?: string | null
          user_id: string
          weekly_digest?: boolean
        }
        Update: {
          available?: boolean
          digest_email?: string | null
          last_digest_at?: string | null
          master_pitch?: string | null
          master_role?: string | null
          user_id?: string
          weekly_digest?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "builder_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_retainers: {
        Row: {
          builder_id: string
          created_at: string
          hours_per_week: number
          id: string
          project_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          hours_per_week: number
          id?: string
          project_id: string
          status?: string
        }
        Update: {
          builder_id?: string
          created_at?: string
          hours_per_week?: number
          id?: string
          project_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_retainers_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builder_retainers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "builder_retainers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_verifiable_credentials: {
        Row: {
          claim_type: Database["public"]["Enums"]["credential_claim"]
          event_id: string
          id: string
          issuer: string
          proof_hash: string
          source: string
          user_id: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          claim_type: Database["public"]["Enums"]["credential_claim"]
          event_id: string
          id?: string
          issuer?: string
          proof_hash: string
          source: string
          user_id: string
          verified_at?: string
        }
        Update: {
          claim_type?: Database["public"]["Enums"]["credential_claim"]
          event_id?: string
          id?: string
          issuer?: string
          proof_hash?: string
          source?: string
          user_id?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_verifiable_credentials_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cofounder_alignment_matrix: {
        Row: {
          equity_range_offered: string
          id: string
          location_preference: Database["public"]["Enums"]["location_type"]
          project_id: string
          time_commitment: Database["public"]["Enums"]["commitment_type"]
          timezone_overlap_min: number
          vesting_schedule: string
        }
        ComputedFields: never
        Insert: {
          equity_range_offered?: string
          id?: string
          location_preference?: Database["public"]["Enums"]["location_type"]
          project_id: string
          time_commitment?: Database["public"]["Enums"]["commitment_type"]
          timezone_overlap_min?: number
          vesting_schedule?: string
        }
        Update: {
          equity_range_offered?: string
          id?: string
          location_preference?: Database["public"]["Enums"]["location_type"]
          project_id?: string
          time_commitment?: Database["public"]["Enums"]["commitment_type"]
          timezone_overlap_min?: number
          vesting_schedule?: string
        }
        Relationships: [
          {
            foreignKeyName: "cofounder_alignment_matrix_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "cofounder_alignment_matrix_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      commitment_checklists: {
        Row: {
          ip_assignment: boolean
          request_id: string
          time_commitment: boolean
          user_id: string
          vesting: boolean
        }
        ComputedFields: never
        Insert: {
          ip_assignment?: boolean
          request_id: string
          time_commitment?: boolean
          user_id: string
          vesting?: boolean
        }
        Update: {
          ip_assignment?: boolean
          request_id?: string
          time_commitment?: boolean
          user_id?: string
          vesting?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "commitment_checklists_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "connect_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commitment_checklists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      connect_requests: {
        Row: {
          applicant_id: string
          created_at: string
          flag_reason: string | null
          flagged: boolean
          id: string
          pitch_sentence: string
          project_id: string
          responded_at: string | null
          role_offered: string
          status: Database["public"]["Enums"]["request_status"]
        }
        ComputedFields: never
        Insert: {
          applicant_id: string
          created_at?: string
          flag_reason?: string | null
          flagged?: boolean
          id?: string
          pitch_sentence: string
          project_id: string
          responded_at?: string | null
          role_offered: string
          status?: Database["public"]["Enums"]["request_status"]
        }
        Update: {
          applicant_id?: string
          created_at?: string
          flag_reason?: string | null
          flagged?: boolean
          id?: string
          pitch_sentence?: string
          project_id?: string
          responded_at?: string | null
          role_offered?: string
          status?: Database["public"]["Enums"]["request_status"]
        }
        Relationships: [
          {
            foreignKeyName: "connect_requests_applicant_id_fkey"
            columns: ["applicant_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "connect_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "connect_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      credential_verified_events: {
        Row: {
          event_id: string
          payload: NonNullable<Json>
          source: string
          user_id: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          payload: NonNullable<Json>
          source: string
          user_id: string
          verified_at?: string
        }
        Update: {
          event_id?: string
          payload?: NonNullable<Json>
          source?: string
          user_id?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "credential_verified_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cross_venture_syndicates: {
        Row: {
          automated_revshare_bps: number
          collaboration_type: Database["public"]["Enums"]["apex_collaboration_type"]
          created_at: string
          id: string
          is_demo: boolean
          lead_signed_at: string | null
          lead_venture_id: string
          partner_signed_at: string | null
          partner_venture_id: string
          status: string
          terms: string
        }
        ComputedFields: never
        Insert: {
          automated_revshare_bps?: number
          collaboration_type: Database["public"]["Enums"]["apex_collaboration_type"]
          created_at?: string
          id?: string
          is_demo?: boolean
          lead_signed_at?: string | null
          lead_venture_id: string
          partner_signed_at?: string | null
          partner_venture_id: string
          status?: string
          terms?: string
        }
        Update: {
          automated_revshare_bps?: number
          collaboration_type?: Database["public"]["Enums"]["apex_collaboration_type"]
          created_at?: string
          id?: string
          is_demo?: boolean
          lead_signed_at?: string | null
          lead_venture_id?: string
          partner_signed_at?: string | null
          partner_venture_id?: string
          status?: string
          terms?: string
        }
        Relationships: [
          {
            foreignKeyName: "cross_venture_syndicates_lead_venture_id_fkey"
            columns: ["lead_venture_id"]
            isOneToOne: false
            referencedRelation: "venture_formations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cross_venture_syndicates_partner_venture_id_fkey"
            columns: ["partner_venture_id"]
            isOneToOne: false
            referencedRelation: "venture_formations"
            referencedColumns: ["id"]
          },
        ]
      }
      ecosystem_activity: {
        Row: {
          created_at: string
          event_type: string
          id: number
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: never
          project_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: never
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ecosystem_activity_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "ecosystem_activity_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ecosystem_job_items: {
        Row: {
          completed_at: string
          item_key: string
          job_name: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          item_key: string
          job_name: string
        }
        Update: {
          completed_at?: string
          item_key?: string
          job_name?: string
        }
        Relationships: []
      }
      ecosystem_job_state: {
        Row: {
          lease_until: string | null
          name: string
          pause_reason: string | null
          paused: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          lease_until?: string | null
          name: string
          pause_reason?: string | null
          paused?: boolean
          updated_at?: string
        }
        Update: {
          lease_until?: string | null
          name?: string
          pause_reason?: string | null
          paused?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      ecosystem_outbox: {
        Row: {
          completed_at: string | null
          created_at: string
          event_type: string
          id: string
          last_error: string | null
          request_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          event_type: string
          id?: string
          last_error?: string | null
          request_id: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          event_type?: string
          id?: string
          last_error?: string | null
          request_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ecosystem_outbox_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "connect_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecosystem_outbox_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      execution_sprints: {
        Row: {
          builder_id: string
          ci_status: string
          created_at: string
          currency: string
          duration_days: number
          escrow_amount: number
          funding_status: string
          id: string
          is_demo: boolean
          milestone_pr_url: string | null
          project_id: string
          sprint_goal: string
          status: Database["public"]["Enums"]["execution_sprint_status"]
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          ci_status?: string
          created_at?: string
          currency?: string
          duration_days?: number
          escrow_amount?: number
          funding_status?: string
          id?: string
          is_demo?: boolean
          milestone_pr_url?: string | null
          project_id: string
          sprint_goal: string
          status?: Database["public"]["Enums"]["execution_sprint_status"]
        }
        Update: {
          builder_id?: string
          ci_status?: string
          created_at?: string
          currency?: string
          duration_days?: number
          escrow_amount?: number
          funding_status?: string
          id?: string
          is_demo?: boolean
          milestone_pr_url?: string | null
          project_id?: string
          sprint_goal?: string
          status?: Database["public"]["Enums"]["execution_sprint_status"]
        }
        Relationships: [
          {
            foreignKeyName: "execution_sprints_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "execution_sprints_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "execution_sprints_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_settings: {
        Row: {
          access_token_encrypted: string | null
          enabled: boolean
          id: string
          provider: Database["public"]["Enums"]["integration_provider"]
          settings_json: NonNullable<Json>
          user_id: string
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          access_token_encrypted?: string | null
          enabled?: boolean
          id?: string
          provider: Database["public"]["Enums"]["integration_provider"]
          settings_json?: NonNullable<Json>
          user_id: string
          webhook_url?: string | null
        }
        Update: {
          access_token_encrypted?: string | null
          enabled?: boolean
          id?: string
          provider?: Database["public"]["Enums"]["integration_provider"]
          settings_json?: NonNullable<Json>
          user_id?: string
          webhook_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "integration_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_deal_rooms: {
        Row: {
          access_level: Database["public"]["Enums"]["deal_access_level"]
          created_at: string
          diligence_score: number | null
          id: string
          investor_workspace_id: string | null
          is_demo: boolean
          live_telemetry_enabled: boolean
          project_id: string
          request_status: string
        }
        ComputedFields: never
        Insert: {
          access_level?: Database["public"]["Enums"]["deal_access_level"]
          created_at?: string
          diligence_score?: number | null
          id?: string
          investor_workspace_id?: string | null
          is_demo?: boolean
          live_telemetry_enabled?: boolean
          project_id: string
          request_status?: string
        }
        Update: {
          access_level?: Database["public"]["Enums"]["deal_access_level"]
          created_at?: string
          diligence_score?: number | null
          id?: string
          investor_workspace_id?: string | null
          is_demo?: boolean
          live_telemetry_enabled?: boolean
          project_id?: string
          request_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_deal_rooms_investor_workspace_id_fkey"
            columns: ["investor_workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "investor_deal_rooms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "investor_deal_rooms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_workspace_verifications: {
        Row: {
          verified_at: string
          verifier_reference: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          verified_at?: string
          verifier_reference: string
          workspace_id: string
        }
        Update: {
          verified_at?: string
          verifier_reference?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_workspace_verifications_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      match_feedback_loops: {
        Row: {
          connect_request_id: string
          created_at: string
          feedback_notes: string | null
          id: string
          owner_rating: number | null
          pass_reason: Database["public"]["Enums"]["pass_reason_type"] | null
        }
        ComputedFields: never
        Insert: {
          connect_request_id: string
          created_at?: string
          feedback_notes?: string | null
          id?: string
          owner_rating?: number | null
          pass_reason?: Database["public"]["Enums"]["pass_reason_type"] | null
        }
        Update: {
          connect_request_id?: string
          created_at?: string
          feedback_notes?: string | null
          id?: string
          owner_rating?: number | null
          pass_reason?: Database["public"]["Enums"]["pass_reason_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "match_feedback_loops_connect_request_id_fkey"
            columns: ["connect_request_id"]
            isOneToOne: true
            referencedRelation: "connect_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_embeddings: {
        Row: {
          content_hash: string
          embedding: string
          profile_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_hash: string
          embedding: string
          profile_id: string
          updated_at?: string
        }
        Update: {
          content_hash?: string
          embedding?: string
          profile_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_embeddings_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          direct_contact: string | null
          full_name: string | null
          github_handle: string | null
          github_stats: Json | null
          id: string
          is_demo: boolean
          primary_link: string | null
          reputation_score: number
          skills: string[]
          verification_status: Database["public"]["Enums"]["verification_status"]
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          direct_contact?: string | null
          full_name?: string | null
          github_handle?: string | null
          github_stats?: Json | null
          id: string
          is_demo?: boolean
          primary_link?: string | null
          reputation_score?: number
          skills?: string[]
          verification_status?: Database["public"]["Enums"]["verification_status"]
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          direct_contact?: string | null
          full_name?: string | null
          github_handle?: string | null
          github_stats?: Json | null
          id?: string
          is_demo?: boolean
          primary_link?: string | null
          reputation_score?: number
          skills?: string[]
          verification_status?: Database["public"]["Enums"]["verification_status"]
        }
        Relationships: []
      }
      project_bounties: {
        Row: {
          assignee_id: string | null
          builder_signed_at: string | null
          created_at: string
          currency: string
          delivery_url: string | null
          description: string
          duration: string
          funding_status: string
          id: string
          is_demo: boolean
          owner_signed_at: string | null
          payout_type: Database["public"]["Enums"]["bounty_payout"]
          project_id: string
          reward_amount: number
          status: Database["public"]["Enums"]["bounty_status"]
          tech_stack: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          builder_signed_at?: string | null
          created_at?: string
          currency?: string
          delivery_url?: string | null
          description?: string
          duration?: string
          funding_status?: string
          id?: string
          is_demo?: boolean
          owner_signed_at?: string | null
          payout_type?: Database["public"]["Enums"]["bounty_payout"]
          project_id: string
          reward_amount: number
          status?: Database["public"]["Enums"]["bounty_status"]
          tech_stack?: string[]
          title: string
        }
        Update: {
          assignee_id?: string | null
          builder_signed_at?: string | null
          created_at?: string
          currency?: string
          delivery_url?: string | null
          description?: string
          duration?: string
          funding_status?: string
          id?: string
          is_demo?: boolean
          owner_signed_at?: string | null
          payout_type?: Database["public"]["Enums"]["bounty_payout"]
          project_id?: string
          reward_amount?: number
          status?: Database["public"]["Enums"]["bounty_status"]
          tech_stack?: string[]
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_bounties_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bounties_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_bounties_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_embeddings: {
        Row: {
          content_hash: string
          embedding: string
          project_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_hash: string
          embedding: string
          project_id: string
          updated_at?: string
        }
        Update: {
          content_hash?: string
          embedding?: string
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_embeddings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_embeddings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_events: {
        Row: {
          created_at: string
          event_type: Database["public"]["Enums"]["project_event_type"]
          id: number
          project_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: Database["public"]["Enums"]["project_event_type"]
          id?: never
          project_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: Database["public"]["Enums"]["project_event_type"]
          id?: never
          project_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_merger_proposals: {
        Row: {
          created_at: string
          id: string
          proposer_id: string
          risk_tolerance: string
          source_project: string
          status: string
          target_project: string
          terms: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          proposer_id: string
          risk_tolerance: string
          source_project: string
          status?: string
          target_project: string
          terms: string
        }
        Update: {
          created_at?: string
          id?: string
          proposer_id?: string
          risk_tolerance?: string
          source_project?: string
          status?: string
          target_project?: string
          terms?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_merger_proposals_proposer_id_fkey"
            columns: ["proposer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_merger_proposals_source_project_fkey"
            columns: ["source_project"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_merger_proposals_source_project_fkey"
            columns: ["source_project"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_merger_proposals_target_project_fkey"
            columns: ["target_project"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_merger_proposals_target_project_fkey"
            columns: ["target_project"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_proofs: {
        Row: {
          created_at: string
          id: string
          label: string
          project_id: string
          proof_type: Database["public"]["Enums"]["proof_type"]
          url: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          project_id: string
          proof_type: Database["public"]["Enums"]["proof_type"]
          url: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          project_id?: string
          proof_type?: Database["public"]["Enums"]["proof_type"]
          url?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "project_proofs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "project_proofs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          category: Database["public"]["Enums"]["project_category"]
          created_at: string
          entity_type: Database["public"]["Enums"]["entity_type"]
          id: string
          incentive: Database["public"]["Enums"]["incentive_type"]
          is_demo: boolean
          looking_for: string
          stage: Database["public"]["Enums"]["project_stage"]
          tagline: string
          tech_stack: string[]
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category: Database["public"]["Enums"]["project_category"]
          created_at?: string
          entity_type: Database["public"]["Enums"]["entity_type"]
          id?: string
          incentive: Database["public"]["Enums"]["incentive_type"]
          is_demo?: boolean
          looking_for: string
          stage: Database["public"]["Enums"]["project_stage"]
          tagline: string
          tech_stack?: string[]
          title: string
          user_id?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["project_category"]
          created_at?: string
          entity_type?: Database["public"]["Enums"]["entity_type"]
          id?: string
          incentive?: Database["public"]["Enums"]["incentive_type"]
          is_demo?: boolean
          looking_for?: string
          stage?: Database["public"]["Enums"]["project_stage"]
          tagline?: string
          tech_stack?: string[]
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reciprocal_match_alerts: {
        Row: {
          builder_id: string
          created_at: string
          project_id: string
          similarity: number
        }
        ComputedFields: never
        Insert: {
          builder_id: string
          created_at?: string
          project_id: string
          similarity: number
        }
        Update: {
          builder_id?: string
          created_at?: string
          project_id?: string
          similarity?: number
        }
        Relationships: [
          {
            foreignKeyName: "reciprocal_match_alerts_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reciprocal_match_alerts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "reciprocal_match_alerts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      scout_candidates: {
        Row: {
          created_at: string
          draft_pitch: string
          evidence_summary: string
          handle: string
          id: string
          project_id: string
          run_id: string
          source: string
          source_url: string
          status: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draft_pitch: string
          evidence_summary: string
          handle: string
          id?: string
          project_id: string
          run_id: string
          source: string
          source_url: string
          status?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          draft_pitch?: string
          evidence_summary?: string
          handle?: string
          id?: string
          project_id?: string
          run_id?: string
          source?: string
          source_url?: string
          status?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scout_candidates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "scout_candidates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scout_candidates_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "scout_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scout_candidates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      scout_processed_items: {
        Row: {
          completed_at: string
          item_key: string
          run_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          item_key: string
          run_id: string
        }
        Update: {
          completed_at?: string
          item_key?: string
          run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scout_processed_items_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "scout_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      scout_runs: {
        Row: {
          created_at: string
          id: string
          lease_token: string | null
          lease_until: string | null
          pause_reason: string | null
          project_id: string
          requested_by: string
          status: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lease_token?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          project_id: string
          requested_by: string
          status?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lease_token?: string | null
          lease_until?: string | null
          pause_reason?: string | null
          project_id?: string
          requested_by?: string
          status?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scout_runs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "scout_runs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scout_runs_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scout_runs_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      venture_capital_listings: {
        Row: {
          commit_streak: number | null
          currency: string
          evidence_label: string
          execution_velocity: number | null
          is_demo: boolean
          mrr_growth: number | null
          open_roles: number
          project_id: string
          raising_stage: string
          target_amount: number
        }
        ComputedFields: never
        Insert: {
          commit_streak?: number | null
          currency?: string
          evidence_label?: string
          execution_velocity?: number | null
          is_demo?: boolean
          mrr_growth?: number | null
          open_roles?: number
          project_id: string
          raising_stage?: string
          target_amount?: number
        }
        Update: {
          commit_streak?: number | null
          currency?: string
          evidence_label?: string
          execution_velocity?: number | null
          is_demo?: boolean
          mrr_growth?: number | null
          open_roles?: number
          project_id?: string
          raising_stage?: string
          target_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "venture_capital_listings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "venture_capital_listings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      venture_events: {
        Row: {
          actor_id: string | null
          created_at: string
          event_hash: string
          event_type: string
          id: number
          is_demo: boolean
          payload: NonNullable<Json>
          previous_hash: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          event_hash: string
          event_type: string
          id?: never
          is_demo?: boolean
          payload: NonNullable<Json>
          previous_hash: string
          project_id: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          event_hash?: string
          event_type?: string
          id?: never
          is_demo?: boolean
          payload?: NonNullable<Json>
          previous_hash?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venture_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "venture_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      venture_formations: {
        Row: {
          builder_signed_at: string | null
          dynamic_equity_pool_pct: number
          id: string
          is_demo: boolean
          legal_wrapper_status: Database["public"]["Enums"]["legal_wrapper_status"]
          owner_signed_at: string | null
          partner_id: string | null
          project_id: string
          term_sheet_hash: string | null
          terms: NonNullable<Json>
          total_authorized_shares: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          builder_signed_at?: string | null
          dynamic_equity_pool_pct?: number
          id?: string
          is_demo?: boolean
          legal_wrapper_status?: Database["public"]["Enums"]["legal_wrapper_status"]
          owner_signed_at?: string | null
          partner_id?: string | null
          project_id: string
          term_sheet_hash?: string | null
          terms?: NonNullable<Json>
          total_authorized_shares?: number
          updated_at?: string
        }
        Update: {
          builder_signed_at?: string | null
          dynamic_equity_pool_pct?: number
          id?: string
          is_demo?: boolean
          legal_wrapper_status?: Database["public"]["Enums"]["legal_wrapper_status"]
          owner_signed_at?: string | null
          partner_id?: string | null
          project_id?: string
          term_sheet_hash?: string | null
          terms?: NonNullable<Json>
          total_authorized_shares?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "venture_formations_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venture_formations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "venture_formations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      venture_liquidity_pools: {
        Row: {
          compute_credits_usd: number
          equity_buyback_reserve_pct: number
          evidence_label: string
          id: string
          is_demo: boolean
          project_id: string
          sponsor_org_id: string | null
          sprint_treasury_usd: number
        }
        ComputedFields: never
        Insert: {
          compute_credits_usd?: number
          equity_buyback_reserve_pct?: number
          evidence_label?: string
          id?: string
          is_demo?: boolean
          project_id: string
          sponsor_org_id?: string | null
          sprint_treasury_usd?: number
        }
        Update: {
          compute_credits_usd?: number
          equity_buyback_reserve_pct?: number
          evidence_label?: string
          id?: string
          is_demo?: boolean
          project_id?: string
          sponsor_org_id?: string | null
          sprint_treasury_usd?: number
        }
        Relationships: [
          {
            foreignKeyName: "venture_liquidity_pools_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "venture_liquidity_pools_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venture_liquidity_pools_sponsor_org_id_fkey"
            columns: ["sponsor_org_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_candidate_notes: {
        Row: {
          author_id: string
          created_at: string
          id: string
          note: string
          request_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          id?: string
          note: string
          request_id: string
          workspace_id: string
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: string
          note?: string
          request_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_candidate_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_candidate_notes_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "connect_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_candidate_notes_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_candidates: {
        Row: {
          added_by: string
          builder_id: string
          stage: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          added_by: string
          builder_id: string
          stage?: string
          workspace_id: string
        }
        Update: {
          added_by?: string
          builder_id?: string
          stage?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_candidates_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_candidates_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_candidates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          role: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id: string
          workspace_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["workspace_role"]
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_projects: {
        Row: {
          project_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          project_id: string
          workspace_id: string
        }
        Update: {
          project_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_projects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "match_analytics"
            referencedColumns: ["project_id"]
          },
          {
            foreignKeyName: "workspace_projects_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          created_at: string
          domain: string | null
          id: string
          is_demo: boolean
          logo_url: string | null
          name: string
          owner_id: string | null
          slug: string
          tier: Database["public"]["Enums"]["workspace_tier"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain?: string | null
          id?: string
          is_demo?: boolean
          logo_url?: string | null
          name: string
          owner_id?: string | null
          slug: string
          tier?: Database["public"]["Enums"]["workspace_tier"]
        }
        Update: {
          created_at?: string
          domain?: string | null
          id?: string
          is_demo?: boolean
          logo_url?: string | null
          name?: string
          owner_id?: string | null
          slug?: string
          tier?: Database["public"]["Enums"]["workspace_tier"]
        }
        Relationships: [
          {
            foreignKeyName: "workspaces_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      match_analytics: {
        Row: {
          accepted_count: number | null
          avg_ttfr_hours: number | null
          click_count: number | null
          connect_conversion_rate: number | null
          created_at: string | null
          pitch_count: number | null
          project_id: string | null
          title: string | null
          user_id: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          accepted_count?: never
          avg_ttfr_hours?: never
          click_count?: never
          connect_conversion_rate?: never
          created_at?: string | null
          pitch_count?: never
          project_id?: string | null
          title?: string | null
          user_id?: string | null
          view_count?: never
        }
        Update: {
          accepted_count?: never
          avg_ttfr_hours?: never
          click_count?: never
          connect_conversion_rate?: never
          created_at?: string | null
          pitch_count?: never
          project_id?: string | null
          title?: string | null
          user_id?: string | null
          view_count?: never
        }
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_connect: {
        Args: { _request_id: string }
        Returns: {
          applicant_contact: string
          applicant_name: string
          owner_contact: string
          owner_name: string
          project_title: string
          request_id: string
        }[]
      }
      acquire_ecosystem_job: { Args: { _name: string }; Returns: boolean }
      append_venture_event: {
        Args: {
          _demo?: boolean
          _payload: Json
          _project: string
          _type: string
        }
        Returns: undefined
      }
      applicant_semantic_scores: {
        Args: Record<PropertyKey, never>
        Returns: {
          applicant_id: string
          project_id: string
          similarity: number
        }[]
      }
      attach_workspace_project: {
        Args: { _project: string; _workspace: string }
        Returns: undefined
      }
      available_builders: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
        }[]
      }
      bounty_action: {
        Args: { _action: string; _bounty: string; _delivery?: string }
        Returns: undefined
      }
      claim_scout_run: { Args: { _run: string }; Returns: string }
      configure_apex_agent: {
        Args: {
          _limit: number
          _project: string
          _role: Database["public"]["Enums"]["apex_agent_role"]
          _status: Database["public"]["Enums"]["apex_agent_status"]
        }
        Returns: string
      }
      create_bounty: {
        Args: {
          _amount: number
          _currency: string
          _description: string
          _duration: string
          _payout: Database["public"]["Enums"]["bounty_payout"]
          _project: string
          _title: string
        }
        Returns: string
      }
      create_execution_sprint: {
        Args: {
          _amount: number
          _builder: string
          _currency: string
          _days: number
          _goal: string
          _project: string
        }
        Returns: string
      }
      create_workspace: {
        Args: { _name: string; _slug: string }
        Returns: string
      }
      decline_with_feedback: {
        Args: {
          _notes?: string
          _rating?: number
          _reason: Database["public"]["Enums"]["pass_reason_type"]
          _request_id: string
        }
        Returns: undefined
      }
      execute_apex_chain: {
        Args: {
          _builders: string[]
          _limit: number
          _project: string
          _role: Database["public"]["Enums"]["apex_agent_role"]
        }
        Returns: string
      }
      finish_scout_item: {
        Args: {
          _handle: string
          _pitch: string
          _run: string
          _source: string
          _summary: string
          _token: string
          _url: string
        }
        Returns: undefined
      }
      get_applicant_contact: { Args: { _request_id: string }; Returns: string }
      get_handshake: {
        Args: { _request_id: string }
        Returns: {
          applicant_contact: string
          applicant_name: string
          owner_contact: string
          owner_name: string
          project_title: string
          request_id: string
        }[]
      }
      get_my_contact: { Args: Record<PropertyKey, never>; Returns: string }
      instant_apply: { Args: { _project_id: string }; Returns: string }
      invite_builder: {
        Args: { _builder_id: string; _project_id: string }
        Returns: string
      }
      issue_verified_credential: {
        Args: {
          _claim: Database["public"]["Enums"]["credential_claim"]
          _event: string
          _source: string
        }
        Returns: string
      }
      manage_workspace_member: {
        Args: {
          _role: Database["public"]["Enums"]["workspace_role"]
          _user: string
          _workspace: string
        }
        Returns: undefined
      }
      my_semantic_scores: {
        Args: Record<PropertyKey, never>
        Returns: {
          project_id: string
          similarity: number
        }[]
      }
      portfolio_pipeline: {
        Args: { _workspace: string }
        Returns: {
          builder_id: string
          builder_name: string
          created_at: string
          pitch_sentence: string
          project_id: string
          project_title: string
          request_id: string
          response_hours: number
          status: string
        }[]
      }
      profiles_missing_embeddings: {
        Args: Record<PropertyKey, never>
        Returns: {
          github_stats: Json
          id: string
          skills: string[]
        }[]
      }
      projects_missing_embeddings: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: Database["public"]["Enums"]["project_category"]
          created_at: string
          entity_type: Database["public"]["Enums"]["entity_type"]
          id: string
          incentive: Database["public"]["Enums"]["incentive_type"]
          is_demo: boolean
          looking_for: string
          stage: Database["public"]["Enums"]["project_stage"]
          tagline: string
          tech_stack: string[]
          title: string
          user_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "projects"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      propose_apex_syndicate: {
        Args: {
          _bps: number
          _kind: Database["public"]["Enums"]["apex_collaboration_type"]
          _lead: string
          _partner: string
          _terms: string
        }
        Returns: string
      }
      propose_merger: {
        Args: {
          _risk: string
          _source: string
          _target: string
          _terms: string
        }
        Returns: string
      }
      public_project_badge: {
        Args: { _project_id: string }
        Returns: {
          applicants: number
          looking_for: string
        }[]
      }
      queue_scout: {
        Args: { _project: string; _workspace: string }
        Returns: string
      }
      read_integration_secret: {
        Args: {
          _key: string
          _provider: Database["public"]["Enums"]["integration_provider"]
          _uid: string
        }
        Returns: string
      }
      recommend_builders: {
        Args: { _project_id: string }
        Returns: {
          full_name: string
          github_handle: string
          id: string
          overlap: number
          primary_link: string
          reputation_score: number
          similarity: number
          skills: string[]
          verification_status: Database["public"]["Enums"]["verification_status"]
        }[]
      }
      refresh_autonomous_matches: { Args: { _uid: string }; Returns: number }
      refresh_reciprocal_alerts: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      refresh_reputation: { Args: { _uid: string }; Returns: undefined }
      request_deal_access: {
        Args: { _project: string; _workspace: string }
        Returns: string
      }
      reserve_builder_bandwidth: {
        Args: { _end?: boolean; _hours: number; _project: string }
        Returns: undefined
      }
      respond_apex_syndicate: {
        Args: { _accept: boolean; _id: string }
        Returns: undefined
      }
      respond_merger: {
        Args: { _decision: string; _proposal: string }
        Returns: undefined
      }
      review_deal_access: {
        Args: { _decision: string; _room: string }
        Returns: undefined
      }
      review_scout_candidate: {
        Args: { _candidate: string; _draft: string; _status: string }
        Returns: undefined
      }
      routing_match_score: { Args: { _request_id: string }; Returns: number }
      save_builder_passport: {
        Args: { _headline: string; _username: string }
        Returns: undefined
      }
      save_candidate_note: {
        Args: { _note: string; _request: string; _workspace: string }
        Returns: undefined
      }
      save_venture_terms: {
        Args: {
          _legal: Database["public"]["Enums"]["legal_wrapper_status"]
          _partner: string
          _pool: number
          _project: string
          _shares: number
          _terms: Json
        }
        Returns: string
      }
      save_workspace_candidate: {
        Args: { _builder: string; _stage: string; _workspace: string }
        Returns: undefined
      }
      sign_venture_terms: {
        Args: { _hash: string; _project: string }
        Returns: undefined
      }
      store_integration_secret: {
        Args: {
          _key: string
          _plaintext: string
          _provider: Database["public"]["Enums"]["integration_provider"]
          _uid: string
        }
        Returns: undefined
      }
      submit_sprint_pr: {
        Args: { _sprint: string; _url: string }
        Returns: undefined
      }
      track_project_events: {
        Args: {
          _project_ids: string[]
          _type: Database["public"]["Enums"]["project_event_type"]
        }
        Returns: undefined
      }
      venture_access: { Args: { _project: string }; Returns: boolean }
      verify_apex_ledger: { Args: { _project: string }; Returns: boolean }
      weekly_builder_matches: {
        Args: { _uid: string }
        Returns: {
          project_id: string
          score: number
          title: string
        }[]
      }
      workspace_access: {
        Args: { _manage?: boolean; _workspace: string }
        Returns: boolean
      }
    }
    Enums: {
      apex_agent_role:
        | "ci_pr_auditor"
        | "equity_vesting_keeper"
        | "talent_headhunter"
        | "diligence_oracle"
      apex_agent_status: "active" | "paused" | "awaiting_human_signoff"
      apex_collaboration_type:
        | "shared_engineer_split"
        | "api_revenue_share"
        | "full_stack_merger"
      bounty_payout: "Milestone" | "Completion" | "RevShare"
      bounty_status: "open" | "assigned" | "submitted" | "paid"
      commitment_type:
        | "Side Project (<10h/wk)"
        | "Part-Time (10-20h/wk)"
        | "Full-Time Co-Founder"
      credential_claim:
        | "Top_1_Percent_Committer"
        | "Successful_Exit"
        | "AI_Ship_Streak"
      deal_access_level: "public_teardown" | "nda_verified" | "lead_investor"
      entity_type: "Solo Founder" | "Early Team" | "Company"
      execution_sprint_status:
        | "pending_funding"
        | "funded"
        | "in_progress"
        | "pr_submitted"
        | "verified_released"
      incentive_type: "Equity" | "Paid" | "Equity + Paid" | "Open Source"
      integration_provider:
        | "slack"
        | "linear"
        | "notion"
        | "github"
        | "discord"
        | "telegram"
      legal_wrapper_status:
        | "unincorporated"
        | "delaware_c_corp"
        | "ug_gmbh"
        | "dao_llc"
      location_type: "Remote-Only" | "Hybrid" | "On-Site"
      notification_type:
        | "new_connect_request"
        | "request_accepted"
        | "request_declined"
      pass_reason_type:
        | "stack_mismatch"
        | "overqualified"
        | "underqualified"
        | "time_commitment"
        | "no_response"
        | "position_filled"
      project_category: "AI/ML" | "SaaS" | "DevTools" | "Web3"
      project_event_type: "impression" | "click" | "reveal"
      project_stage: "Idea" | "Prototype" | "Live Revenue" | "Funded"
      proof_type: "github_repo" | "demo_video" | "live_metrics" | "deck_url"
      request_status: "pending" | "accepted" | "declined"
      verification_status: "unverified" | "github_verified" | "top_builder"
      workspace_role: "owner" | "admin" | "member" | "recruiter" | "founder"
      workspace_tier: "Free" | "Pro_Founder" | "Enterprise_VC"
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
      apex_agent_role: [
        "ci_pr_auditor",
        "equity_vesting_keeper",
        "talent_headhunter",
        "diligence_oracle",
      ],
      apex_agent_status: ["active", "paused", "awaiting_human_signoff"],
      apex_collaboration_type: [
        "shared_engineer_split",
        "api_revenue_share",
        "full_stack_merger",
      ],
      bounty_payout: ["Milestone", "Completion", "RevShare"],
      bounty_status: ["open", "assigned", "submitted", "paid"],
      commitment_type: [
        "Side Project (<10h/wk)",
        "Part-Time (10-20h/wk)",
        "Full-Time Co-Founder",
      ],
      credential_claim: [
        "Top_1_Percent_Committer",
        "Successful_Exit",
        "AI_Ship_Streak",
      ],
      deal_access_level: ["public_teardown", "nda_verified", "lead_investor"],
      entity_type: ["Solo Founder", "Early Team", "Company"],
      execution_sprint_status: [
        "pending_funding",
        "funded",
        "in_progress",
        "pr_submitted",
        "verified_released",
      ],
      incentive_type: ["Equity", "Paid", "Equity + Paid", "Open Source"],
      integration_provider: [
        "slack",
        "linear",
        "notion",
        "github",
        "discord",
        "telegram",
      ],
      legal_wrapper_status: [
        "unincorporated",
        "delaware_c_corp",
        "ug_gmbh",
        "dao_llc",
      ],
      location_type: ["Remote-Only", "Hybrid", "On-Site"],
      notification_type: [
        "new_connect_request",
        "request_accepted",
        "request_declined",
      ],
      pass_reason_type: [
        "stack_mismatch",
        "overqualified",
        "underqualified",
        "time_commitment",
        "no_response",
        "position_filled",
      ],
      project_category: ["AI/ML", "SaaS", "DevTools", "Web3"],
      project_event_type: ["impression", "click", "reveal"],
      project_stage: ["Idea", "Prototype", "Live Revenue", "Funded"],
      proof_type: ["github_repo", "demo_video", "live_metrics", "deck_url"],
      request_status: ["pending", "accepted", "declined"],
      verification_status: ["unverified", "github_verified", "top_builder"],
      workspace_role: ["owner", "admin", "member", "recruiter", "founder"],
      workspace_tier: ["Free", "Pro_Founder", "Enterprise_VC"],
    },
  },
} as const
