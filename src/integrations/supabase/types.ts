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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      captacao: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string
          id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao: string
          id?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string
          id?: string
        }
        Relationships: []
      }
      cidades: {
        Row: {
          cod: number | null
          estado_id: string | null
          id: string
          nome: string | null
        }
        ComputedFields: never
        Insert: {
          cod?: number | null
          estado_id?: string | null
          id: string
          nome?: string | null
        }
        Update: {
          cod?: number | null
          estado_id?: string | null
          id?: string
          nome?: string | null
        }
        Relationships: []
      }
      clientes: {
        Row: {
          ativo: boolean
          captacao_id: string | null
          cep: string | null
          cidade: string | null
          cpf_cnpj: string
          created_at: string
          created_by: string | null
          email: string | null
          endereco: string | null
          id: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          observacoes: string | null
          segurado: string
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          captacao_id?: string | null
          cep?: string | null
          cidade?: string | null
          cpf_cnpj: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          observacoes?: string | null
          segurado: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          captacao_id?: string | null
          cep?: string | null
          cidade?: string | null
          cpf_cnpj?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          observacoes?: string | null
          segurado?: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clientes_captacao_id_fkey"
            columns: ["captacao_id"]
            isOneToOne: false
            referencedRelation: "captacao"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes_audit_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          cliente_id: string
          created_at: string
          field_name: string
          id: string
          new_value: string | null
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          cliente_id: string
          created_at?: string
          field_name: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          cliente_id?: string
          created_at?: string
          field_name?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: []
      }
      clientes_historico: {
        Row: {
          ativo: boolean
          captacao_id: string | null
          cep: string | null
          change_type: string
          changed_at: string
          changed_by: string | null
          cidade: string | null
          cliente_id: string
          cpf_cnpj: string
          email: string | null
          endereco: string | null
          id: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          observacoes: string | null
          segurado: string
          telefone: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          ativo: boolean
          captacao_id?: string | null
          cep?: string | null
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          cidade?: string | null
          cliente_id: string
          cpf_cnpj: string
          email?: string | null
          endereco?: string | null
          id?: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          observacoes?: string | null
          segurado: string
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          ativo?: boolean
          captacao_id?: string | null
          cep?: string | null
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          cidade?: string | null
          cliente_id?: string
          cpf_cnpj?: string
          email?: string | null
          endereco?: string | null
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          observacoes?: string | null
          segurado?: string
          telefone?: string | null
          uf?: string | null
        }
        Relationships: []
      }
      cotacoes: {
        Row: {
          captacao_caminho_indicacao: string | null
          captacao_canal_outro: string | null
          captacao_canal_prospeccao: string | null
          captacao_cliente_indicador: string | null
          captacao_cliente_origem: string | null
          captacao_colaborador: string | null
          captacao_evento: string | null
          captacao_feira: string | null
          captacao_feira_tipo: string | null
          captacao_id: string | null
          captacao_indicador_empresa: string | null
          captacao_indicador_empresa_flag: string | null
          captacao_indicador_nome: string | null
          captacao_parceira: string | null
          captacao_parceria_tipo: string | null
          cliente_id: string | null
          comentarios: string | null
          cpf_cnpj: string
          created_at: string
          data_cotacao: string
          data_fechamento: string | null
          fim_vigencia: string | null
          id: string
          inicio_vigencia: string | null
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          motivo_recusa: string | null
          num_proposta: string | null
          numero_cotacao: string
          observacoes: string | null
          produtor_cotador_id: string | null
          produtor_negociador_id: string | null
          produtor_origem_id: string | null
          ramo_id: string | null
          segmento: string | null
          segurado: string
          seguradora_id: string | null
          status: string
          status_seguradora_id: string | null
          tipo: string | null
          unidade_id: string | null
          updated_at: string
          updated_by: string | null
          valor_premio: number | null
        }
        ComputedFields: never
        Insert: {
          captacao_caminho_indicacao?: string | null
          captacao_canal_outro?: string | null
          captacao_canal_prospeccao?: string | null
          captacao_cliente_indicador?: string | null
          captacao_cliente_origem?: string | null
          captacao_colaborador?: string | null
          captacao_evento?: string | null
          captacao_feira?: string | null
          captacao_feira_tipo?: string | null
          captacao_id?: string | null
          captacao_indicador_empresa?: string | null
          captacao_indicador_empresa_flag?: string | null
          captacao_indicador_nome?: string | null
          captacao_parceira?: string | null
          captacao_parceria_tipo?: string | null
          cliente_id?: string | null
          comentarios?: string | null
          cpf_cnpj: string
          created_at?: string
          data_cotacao?: string
          data_fechamento?: string | null
          fim_vigencia?: string | null
          id?: string
          inicio_vigencia?: string | null
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          motivo_recusa?: string | null
          num_proposta?: string | null
          numero_cotacao: string
          observacoes?: string | null
          produtor_cotador_id?: string | null
          produtor_negociador_id?: string | null
          produtor_origem_id?: string | null
          ramo_id?: string | null
          segmento?: string | null
          segurado: string
          seguradora_id?: string | null
          status?: string
          status_seguradora_id?: string | null
          tipo?: string | null
          unidade_id?: string | null
          updated_at?: string
          updated_by?: string | null
          valor_premio?: number | null
        }
        Update: {
          captacao_caminho_indicacao?: string | null
          captacao_canal_outro?: string | null
          captacao_canal_prospeccao?: string | null
          captacao_cliente_indicador?: string | null
          captacao_cliente_origem?: string | null
          captacao_colaborador?: string | null
          captacao_evento?: string | null
          captacao_feira?: string | null
          captacao_feira_tipo?: string | null
          captacao_id?: string | null
          captacao_indicador_empresa?: string | null
          captacao_indicador_empresa_flag?: string | null
          captacao_indicador_nome?: string | null
          captacao_parceira?: string | null
          captacao_parceria_tipo?: string | null
          cliente_id?: string | null
          comentarios?: string | null
          cpf_cnpj?: string
          created_at?: string
          data_cotacao?: string
          data_fechamento?: string | null
          fim_vigencia?: string | null
          id?: string
          inicio_vigencia?: string | null
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          motivo_recusa?: string | null
          num_proposta?: string | null
          numero_cotacao?: string
          observacoes?: string | null
          produtor_cotador_id?: string | null
          produtor_negociador_id?: string | null
          produtor_origem_id?: string | null
          ramo_id?: string | null
          segmento?: string | null
          segurado?: string
          seguradora_id?: string | null
          status?: string
          status_seguradora_id?: string | null
          tipo?: string | null
          unidade_id?: string | null
          updated_at?: string
          updated_by?: string | null
          valor_premio?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cotacoes_captacao_id_fkey"
            columns: ["captacao_id"]
            isOneToOne: false
            referencedRelation: "captacao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes_restricted"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_produtor_cotador_id_fkey"
            columns: ["produtor_cotador_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_produtor_negociador_id_fkey"
            columns: ["produtor_negociador_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_produtor_origem_id_fkey"
            columns: ["produtor_origem_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_ramo_id_fkey"
            columns: ["ramo_id"]
            isOneToOne: false
            referencedRelation: "ramos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_seguradora_id_fkey"
            columns: ["seguradora_id"]
            isOneToOne: false
            referencedRelation: "seguradoras"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_status_seguradora_id_fkey"
            columns: ["status_seguradora_id"]
            isOneToOne: false
            referencedRelation: "status_seguradora"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cotacoes_unidade_id_fkey"
            columns: ["unidade_id"]
            isOneToOne: false
            referencedRelation: "unidades"
            referencedColumns: ["id"]
          },
        ]
      }
      cotacoes_audit_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          cotacao_id: string
          created_at: string
          field_name: string
          id: string
          new_value: string | null
          numero_cotacao: string
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          cotacao_id: string
          created_at?: string
          field_name: string
          id?: string
          new_value?: string | null
          numero_cotacao: string
          old_value?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          cotacao_id?: string
          created_at?: string
          field_name?: string
          id?: string
          new_value?: string | null
          numero_cotacao?: string
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cotacoes_audit_log_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      cotacoes_historico: {
        Row: {
          captacao_id: string | null
          change_type: string
          changed_at: string
          changed_by: string | null
          cliente_id: string | null
          comentarios: string | null
          cotacao_id: string
          cpf_cnpj: string
          data_cotacao: string
          data_fechamento: string | null
          id: string
          motivo_recusa: string | null
          num_proposta: string | null
          numero_cotacao: string
          observacoes: string | null
          produtor_cotador_id: string | null
          produtor_negociador_id: string | null
          produtor_origem_id: string | null
          ramo_id: string | null
          segmento: string | null
          segurado: string
          seguradora_id: string | null
          status: string
          status_seguradora_id: string | null
          tipo: string | null
          unidade_id: string | null
          valor_premio: number | null
        }
        ComputedFields: never
        Insert: {
          captacao_id?: string | null
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          cliente_id?: string | null
          comentarios?: string | null
          cotacao_id: string
          cpf_cnpj: string
          data_cotacao: string
          data_fechamento?: string | null
          id?: string
          motivo_recusa?: string | null
          num_proposta?: string | null
          numero_cotacao: string
          observacoes?: string | null
          produtor_cotador_id?: string | null
          produtor_negociador_id?: string | null
          produtor_origem_id?: string | null
          ramo_id?: string | null
          segmento?: string | null
          segurado: string
          seguradora_id?: string | null
          status: string
          status_seguradora_id?: string | null
          tipo?: string | null
          unidade_id?: string | null
          valor_premio?: number | null
        }
        Update: {
          captacao_id?: string | null
          change_type?: string
          changed_at?: string
          changed_by?: string | null
          cliente_id?: string | null
          comentarios?: string | null
          cotacao_id?: string
          cpf_cnpj?: string
          data_cotacao?: string
          data_fechamento?: string | null
          id?: string
          motivo_recusa?: string | null
          num_proposta?: string | null
          numero_cotacao?: string
          observacoes?: string | null
          produtor_cotador_id?: string | null
          produtor_negociador_id?: string | null
          produtor_origem_id?: string | null
          ramo_id?: string | null
          segmento?: string | null
          segurado?: string
          seguradora_id?: string | null
          status?: string
          status_seguradora_id?: string | null
          tipo?: string | null
          unidade_id?: string | null
          valor_premio?: number | null
        }
        Relationships: []
      }
      estados: {
        Row: {
          cod: number | null
          id: string
          nome: string | null
          sigla: string | null
        }
        ComputedFields: never
        Insert: {
          cod?: number | null
          id: string
          nome?: string | null
          sigla?: string | null
        }
        Update: {
          cod?: number | null
          id?: string
          nome?: string | null
          sigla?: string | null
        }
        Relationships: []
      }
      metas: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          mes: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id: string
          quantidade: number
          tipo_meta_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          mes: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id: string
          quantidade?: number
          tipo_meta_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          mes?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id?: string
          quantidade?: number
          tipo_meta_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "metas_produtor_id_fkey"
            columns: ["produtor_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "metas_tipo_meta_id_fkey"
            columns: ["tipo_meta_id"]
            isOneToOne: false
            referencedRelation: "tipos_meta"
            referencedColumns: ["id"]
          },
        ]
      }
      metas_premio: {
        Row: {
          ano: number
          created_at: string
          created_by: string | null
          id: string
          meta_abr: number
          meta_ago: number
          meta_dez: number
          meta_fev: number
          meta_jan: number
          meta_jul: number
          meta_jun: number
          meta_mai: number
          meta_mar: number
          meta_nov: number
          meta_out: number
          meta_set: number
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ano: number
          created_at?: string
          created_by?: string | null
          id?: string
          meta_abr?: number
          meta_ago?: number
          meta_dez?: number
          meta_fev?: number
          meta_jan?: number
          meta_jul?: number
          meta_jun?: number
          meta_mai?: number
          meta_mar?: number
          meta_nov?: number
          meta_out?: number
          meta_set?: number
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id: string
          updated_at?: string
        }
        Update: {
          ano?: number
          created_at?: string
          created_by?: string | null
          id?: string
          meta_abr?: number
          meta_ago?: number
          meta_dez?: number
          meta_fev?: number
          meta_jan?: number
          meta_jul?: number
          meta_jun?: number
          meta_mai?: number
          meta_mar?: number
          meta_nov?: number
          meta_out?: number
          meta_set?: number
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          produtor_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "metas_premio_produtor_id_fkey"
            columns: ["produtor_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
        ]
      }
      produtores: {
        Row: {
          ativo: boolean
          codigo_prod: string | null
          created_at: string
          email: string
          id: string
          nome: string
          ordem: number | null
          papel: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo_prod?: string | null
          created_at?: string
          email: string
          id?: string
          nome: string
          ordem?: number | null
          papel?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          codigo_prod?: string | null
          created_at?: string
          email?: string
          id?: string
          nome?: string
          ordem?: number | null
          papel?: string
          updated_at?: string
        }
        Relationships: []
      }
      produtos: {
        Row: {
          cidade: string | null
          cliente_indicado: string | null
          consultor: string
          created_at: string
          created_by: string | null
          data_realizada: string | null
          data_registro: string
          id: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          observacao: string | null
          segurado: string
          subtipo: string | null
          tipo: string
          tipo_indicacao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          cliente_indicado?: string | null
          consultor: string
          created_at?: string
          created_by?: string | null
          data_realizada?: string | null
          data_registro?: string
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          observacao?: string | null
          segurado: string
          subtipo?: string | null
          tipo: string
          tipo_indicacao?: string | null
          updated_at?: string
        }
        Update: {
          cidade?: string | null
          cliente_indicado?: string | null
          consultor?: string
          created_at?: string
          created_by?: string | null
          data_realizada?: string | null
          data_registro?: string
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          observacao?: string | null
          segurado?: string
          subtipo?: string | null
          tipo?: string
          tipo_indicacao?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ativo: boolean
          created_at: string
          email: string
          id: string
          modulo: Database["public"]["Enums"]["modulo_tipo"]
          nome: string
          papel: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          email: string
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          nome: string
          papel?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          email?: string
          id?: string
          modulo?: Database["public"]["Enums"]["modulo_tipo"]
          nome?: string
          papel?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ramos: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          descricao: string
          id: string
          ordem: number | null
          ramo_agrupado: string | null
          regra: string | null
          segmento: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          descricao: string
          id?: string
          ordem?: number | null
          ramo_agrupado?: string | null
          regra?: string | null
          segmento?: string | null
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
          ordem?: number | null
          ramo_agrupado?: string | null
          regra?: string | null
          segmento?: string | null
        }
        Relationships: []
      }
      realizado_premio: {
        Row: {
          ano: number
          cnpj: string | null
          created_at: string
          id: string
          importacao_id: string
          inicio_vigencia: string | null
          mes: number
          produtor_id: string | null
          produtor_nome: string
          ramo_agrupado: string | null
          ramo_nome: string | null
          seguradora_nome: string | null
          tipo_produtor: string
          valor_premio: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          cnpj?: string | null
          created_at?: string
          id?: string
          importacao_id: string
          inicio_vigencia?: string | null
          mes: number
          produtor_id?: string | null
          produtor_nome: string
          ramo_agrupado?: string | null
          ramo_nome?: string | null
          seguradora_nome?: string | null
          tipo_produtor?: string
          valor_premio?: number
        }
        Update: {
          ano?: number
          cnpj?: string | null
          created_at?: string
          id?: string
          importacao_id?: string
          inicio_vigencia?: string | null
          mes?: number
          produtor_id?: string | null
          produtor_nome?: string
          ramo_agrupado?: string | null
          ramo_nome?: string | null
          seguradora_nome?: string | null
          tipo_produtor?: string
          valor_premio?: number
        }
        Relationships: [
          {
            foreignKeyName: "realizado_premio_importacao_id_fkey"
            columns: ["importacao_id"]
            isOneToOne: false
            referencedRelation: "realizado_premio_importacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "realizado_premio_produtor_id_fkey"
            columns: ["produtor_id"]
            isOneToOne: false
            referencedRelation: "produtores"
            referencedColumns: ["id"]
          },
        ]
      }
      realizado_premio_importacoes: {
        Row: {
          ano: number
          arquivo_nome: string | null
          id: string
          importado_em: string
          importado_por: string | null
          linhas_processadas: number
          modo: string
          observacoes: string | null
          total_valor: number
        }
        ComputedFields: never
        Insert: {
          ano: number
          arquivo_nome?: string | null
          id?: string
          importado_em?: string
          importado_por?: string | null
          linhas_processadas?: number
          modo?: string
          observacoes?: string | null
          total_valor?: number
        }
        Update: {
          ano?: number
          arquivo_nome?: string | null
          id?: string
          importado_em?: string
          importado_por?: string | null
          linhas_processadas?: number
          modo?: string
          observacoes?: string | null
          total_valor?: number
        }
        Relationships: []
      }
      seguradoras: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          id: string
          nome: string
          ordem: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          id?: string
          nome: string
          ordem?: number | null
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          id?: string
          nome?: string
          ordem?: number | null
        }
        Relationships: []
      }
      status_seguradora: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          descricao: string
          id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          descricao: string
          id?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
        }
        Relationships: []
      }
      tipos_meta: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string
          id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao: string
          id?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string
          id?: string
        }
        Relationships: []
      }
      unidades: {
        Row: {
          ativo: boolean
          codigo: string
          created_at: string
          descricao: string
          id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo: string
          created_at?: string
          descricao: string
          id?: string
        }
        Update: {
          ativo?: boolean
          codigo?: string
          created_at?: string
          descricao?: string
          id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string
          is_active: boolean
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      weekly_reminder_confirmations: {
        Row: {
          confirmed_date: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confirmed_date?: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          confirmed_date?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      clientes_restricted: {
        Row: {
          ativo: boolean | null
          cidade: string | null
          cpf_cnpj: string | null
          id: string | null
          segurado: string | null
          uf: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          cidade?: string | null
          cpf_cnpj?: string | null
          id?: string | null
          segurado?: string | null
          uf?: string | null
        }
        Update: {
          ativo?: boolean | null
          cidade?: string | null
          cpf_cnpj?: string | null
          id?: string | null
          segurado?: string | null
          uf?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      generate_cotacao_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_produtor_email: { Args: { _produtor_id: string }; Returns: string }
      util_parse_br_timestamptz: {
        Args: { tz?: string; v: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "produtor" | "faturamento"
      modulo_tipo: "Transportes" | "Ramos Elementares"
      user_role: "admin" | "faturamento" | "produtor" | "viewer"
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
      app_role: ["admin", "produtor", "faturamento"],
      modulo_tipo: ["Transportes", "Ramos Elementares"],
      user_role: ["admin", "faturamento", "produtor", "viewer"],
    },
  },
} as const
