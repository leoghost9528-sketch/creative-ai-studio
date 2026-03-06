-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('script', 'image', 'idea', 'analysis')),
  thumbnail_url TEXT,
  content JSONB,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'completed', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'ai')),
  content TEXT NOT NULL,
  suggestions TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  metric_type TEXT NOT NULL CHECK (metric_type IN ('overview', 'engagement', 'reach')),
  value NUMERIC NOT NULL,
  change_percentage NUMERIC NOT NULL,
  period_start TIMESTAMP WITH TIME ZONE NOT NULL,
  period_end TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insights table
CREATE TABLE IF NOT EXISTS insights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('best_time', 'top_tags', 'content_suggestion')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_insights_user_id ON insights(user_id);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE insights ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for projects table
CREATE POLICY "Users can view their own projects" ON projects
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own projects" ON projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects" ON projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects" ON projects
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for chat_messages table
CREATE POLICY "Users can view their own messages" ON chat_messages
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own messages" ON chat_messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for analytics table
CREATE POLICY "Users can view their own analytics" ON analytics
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own analytics" ON analytics
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for insights table
CREATE POLICY "Users can view their own insights" ON insights
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own insights" ON insights
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO users (id, email, name, avatar_url, bio, subscription_tier) VALUES
  ('00000000-0000-0000-0000-000000000001', 'alex@example.com', 'Alex Rivera', 'https://picsum.photos/seed/avatar/200/200', '用 AI 赋能创意，探索数字艺术的无限可能。', 'pro')
ON CONFLICT (email) DO NOTHING;

INSERT INTO projects (user_id, title, description, type, thumbnail_url, status) VALUES
  ('00000000-0000-0000-0000-000000000001', '科技评测脚本', '最新科技产品评测视频脚本', 'script', 'https://picsum.photos/seed/tech/100/100', 'completed'),
  ('00000000-0000-0000-0000-000000000001', '生活方式封面图', 'Vlog封面设计', 'image', 'https://picsum.photos/seed/lifestyle/100/100', 'completed')
ON CONFLICT DO NOTHING;

INSERT INTO chat_messages (user_id, role, content, suggestions) VALUES
  ('00000000-0000-0000-0000-000000000001', 'ai', '你好！我是你的成长AI助手。今天你想创作什么内容？', NULL),
  ('00000000-0000-0000-0000-000000000001', 'user', '我需要一些吸引人的标题，用于面向忙碌职场人士的健身应用发布。', NULL),
  ('00000000-0000-0000-0000-000000000001', 'ai', '这里有一些为您量身定制的标题创意：', ARRAY['"精英健身，无需通勤。"', '"专为CEO打造的15分钟运动法。"', '"投资你最核心的资产：你自己。"'])
ON CONFLICT DO NOTHING;

INSERT INTO analytics (user_id, metric_type, value, change_percentage, period_start, period_end) VALUES
  ('00000000-0000-0000-0000-000000000001', 'overview', 24.8, 12.5, NOW() - INTERVAL '30 days', NOW()),
  ('00000000-0000-0000-0000-000000000001', 'engagement', 4200, 8.4, NOW() - INTERVAL '30 days', NOW()),
  ('00000000-0000-0000-0000-000000000001', 'reach', 12500, 15.2, NOW() - INTERVAL '30 days', NOW())
ON CONFLICT DO NOTHING;

INSERT INTO insights (user_id, type, title, description, data) VALUES
  ('00000000-0000-0000-0000-000000000001', 'best_time', '最佳发布时间', '周二晚上 6:00 (EST) 是您的互动高峰期。', '{"day": "Tuesday", "time": "18:00", "timezone": "EST"}'),
  ('00000000-0000-0000-0000-000000000001', 'top_tags', '表现最佳的标签', 'AI 相关内容使触达提升了 40%。', '{"tags": ["#创意AI", "#增长思维", "#创作者"], "increase": 40}')
ON CONFLICT DO NOTHING;