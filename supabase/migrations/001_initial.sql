-- CAR Fácil — Schema inicial
-- Executar no Supabase: Dashboard → SQL Editor → cole e execute

-- Sessões de chat (uma por conversa do Seu Raimundo)
CREATE TABLE IF NOT EXISTS sessions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero_car  TEXT,
  municipio   TEXT,
  estado      TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Mensagens do chat (histórico da conversa)
CREATE TABLE IF NOT EXISTS messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID REFERENCES sessions(id) ON DELETE CASCADE,
  role        TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content     TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Pendências identificadas pelo assistente em cada sessão
CREATE TABLE IF NOT EXISTS pendencias (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID REFERENCES sessions(id) ON DELETE CASCADE,
  tipo        TEXT NOT NULL,
  descricao   TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Passos do checklist para cada pendência
CREATE TABLE IF NOT EXISTS checklist_items (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pendencia_id UUID REFERENCES pendencias(id) ON DELETE CASCADE,
  ordem        INTEGER NOT NULL,
  descricao    TEXT NOT NULL,
  concluido    BOOLEAN DEFAULT FALSE,
  concluido_at TIMESTAMPTZ
);

-- Índices para performance nas queries mais comuns
CREATE INDEX IF NOT EXISTS idx_messages_session    ON messages(session_id);
CREATE INDEX IF NOT EXISTS idx_pendencias_session  ON pendencias(session_id);
CREATE INDEX IF NOT EXISTS idx_checklist_pendencia ON checklist_items(pendencia_id);

-- RLS: desligado para o hackathon (sem auth no chat público)
ALTER TABLE sessions       DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages       DISABLE ROW LEVEL SECURITY;
ALTER TABLE pendencias     DISABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_items DISABLE ROW LEVEL SECURITY;
