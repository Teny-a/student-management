## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[Node.js后端API]
    C --> D[Supabase数据库]
    C --> E[文件存储服务]
    C --> F[短信服务]
    
    subgraph "前端层"
        B
    end
    
    subgraph "后端服务层"
        C
        G[认证服务]
        H[分配算法服务]
        I[OCR识别服务]
    end
    
    subgraph "数据存储层"
        D
        E
    end
    
    subgraph "外部服务"
        F
        J[邮件服务]
    end
    
    C --> G
    C --> H
    C --> I
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**: vite-init
- **后端**: Node.js + Express@4 + TypeScript
- **数据库**: Supabase (PostgreSQL)
- **UI组件库**: Ant Design@5
- **状态管理**: Zustand
- **路由**: React Router@6
- **HTTP客户端**: Axios

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 登录页面 |
| /dashboard | 总览仪表板，显示四件事整体情况 |
| /ccar663 | CCAR-66R3培训管理页面 |
| /ccar663/config | 培训班配置页面 |
| /ccar663/registration | 报名管理页面 |
| /ccar663/assignment | 学生分配页面 |
| /internship | 校外实习管理页面 |
| /internship/config | 实习配置页面 |
| /internship/application | 志愿管理页面 |
| /internship/assignment | 实习分配页面 |
| /training | 校内实训管理页面 |
| /theory | 校内理论课堂管理页面 |
| /reimbursement | 报销管理页面 |
| /student | 学生门户首页 |
| /student/profile | 个人中心 |
| /student/registration | 报名申请页面 |
| /student/schedule | 课表查询页面 |
| /student/grades | 成绩查询页面 |
| /admin | 系统管理页面 |

## 4. API定义

### 4.1 认证相关API

```
POST /api/auth/login
```

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| username | string | 是 | 学号或工号 |
| password | string | 是 | 密码 |
| role | string | 是 | 角色类型(student/teacher/admin) |

响应参数：
| 参数名 | 参数类型 | 描述 |
|-----------|-------------|-------------|
| token | string | JWT令牌 |
| user | object | 用户信息 |
| role | string | 用户角色 |

### 4.2 CCAR-66R3培训管理API

```
GET /api/ccar663/batches
POST /api/ccar663/batches
PUT /api/ccar663/batches/:id
DELETE /api/ccar663/batches/:id
```

```
GET /api/ccar663/registrations
POST /api/ccar663/registrations
PUT /api/ccar663/registrations/:id/approve
PUT /api/ccar663/registrations/:id/reject
```

```
POST /api/ccar663/auto-assignment
POST /api/ccar663/manual-assignment
```

### 4.3 实习管理API

```
GET /api/internship/companies
POST /api/internship/applications
PUT /api/internship/assignments
GET /api/internship/assignments/auto
```

### 4.4 学生管理API

```
GET /api/students
GET /api/students/:id
PUT /api/students/:id
GET /api/students/:id/progress
```

### 4.5 报销管理API

```
POST /api/reimbursement/receipts
POST /api/reimbursement/receipts/ocr
PUT /api/reimbursement/receipts/:id/approve
```

## 5. 服务器架构图

```mermaid
graph TD
    A[客户端请求] --> B[路由中间件]
    B --> C[认证中间件]
    C --> D[控制器层]
    D --> E[服务层]
    E --> F[数据访问层]
    F --> G[(Supabase数据库)]
    
    subgraph "Express服务器"
        B
        C
        D
        E
        F
    end
    
    D --> H[文件上传服务]
    H --> I[对象存储]
    
    E --> J[外部API调用]
    J --> K[短信服务]
    J --> L[OCR服务]
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USERS ||--o{ REGISTRATIONS : makes
    USERS ||--o{ APPLICATIONS : submits
    USERS ||--o{ GRADES : receives
    BATCHES ||--o{ REGISTRATIONS : contains
    COMPANIES ||--o{ APPLICATIONS : receives
    BATCHES ||--o{ ASSIGNMENTS : has
    
    USERS {
        uuid id PK
        string student_id
        string name
        string email
        string phone
        string role
        string major
        string grade
        float gpa
        json english_level
        json computer_level
        timestamp created_at
    }
    
    BATCHES {
        uuid id PK
        string type
        string name
        string grade
        int max_students
        date start_date
        date end_date
        json config
        string status
        timestamp created_at
    }
    
    REGISTRATIONS {
        uuid id PK
        uuid user_id FK
        uuid batch_id FK
        string status
        string payment_status
        json qualifications
        string rejection_reason
        timestamp applied_at
    }
    
    COMPANIES {
        uuid id PK
        string name
        string location
        json positions
        string contact_person
        string contact_phone
        int max_positions
        timestamp created_at
    }
    
    APPLICATIONS {
        uuid id PK
        uuid user_id FK
        uuid company_id FK
        int priority
        string status
        json weekly_reports
        timestamp created_at
    }
    
    ASSIGNMENTS {
        uuid id PK
        uuid user_id FK
        uuid batch_id FK
        string type
        float progress
        string status
        timestamp assigned_at
    }
    
    GRADES {
        uuid id PK
        uuid user_id FK
        string course_type
        string course_name
        float score
        string evaluation
        uuid instructor_id FK
        timestamp created_at
    }
    
    REIMBURSEMENTS {
        uuid id PK
        uuid user_id FK
        string location
        float amount
        string receipt_type
        json ocr_data
        string status
        timestamp created_at
    }
```

### 6.2 数据定义语言

**用户表 (users)**
```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'teacher', 'admin')),
    major VARCHAR(100),
    grade VARCHAR(20),
    gpa DECIMAL(3,2),
    english_level JSONB,
    computer_level JSONB,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_student_id ON users(student_id);
CREATE INDEX idx_users_grade ON users(grade);
CREATE INDEX idx_users_role ON users(role);
```

**批次表 (batches)**
```sql
-- 创建批次表
CREATE TABLE batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(50) NOT NULL CHECK (type IN ('ccar66_theory', 'ccar66_practice', 'internship', 'training', 'theory_class')),
    name VARCHAR(200) NOT NULL,
    grade VARCHAR(20) NOT NULL,
    max_students INTEGER NOT NULL DEFAULT 50,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    config JSONB,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'ongoing', 'completed')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_batches_type ON batches(type);
CREATE INDEX idx_batches_grade ON batches(grade);
CREATE INDEX idx_batches_status ON batches(status);
```

**报名表 (registrations)**
```sql
-- 创建报名表
CREATE TABLE registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'paid')),
    payment_status VARCHAR(20) DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid')),
    qualifications JSONB,
    rejection_reason TEXT,
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    reviewed_at TIMESTAMP WITH TIME ZONE,
    reviewed_by UUID REFERENCES users(id)
);

-- 创建唯一约束
CREATE UNIQUE INDEX idx_registrations_user_batch ON registrations(user_id, batch_id);
-- 创建索引
CREATE INDEX idx_registrations_status ON registrations(status);
CREATE INDEX idx_registrations_user_id ON registrations(user_id);
```

**分配表 (assignments)**
```sql
-- 创建分配表
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    progress DECIMAL(5,2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'assigned' CHECK (status IN ('assigned', 'in_progress', 'completed', 'exempted')),
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- 创建唯一约束
CREATE UNIQUE INDEX idx_assignments_user_batch ON assignments(user_id, batch_id);
-- 创建索引
CREATE INDEX idx_assignments_user_id ON assignments(user_id);
CREATE INDEX idx_assignments_batch_id ON assignments(batch_id);
```

**成绩表 (grades)**
```sql
-- 创建成绩表
CREATE TABLE grades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_type VARCHAR(50) NOT NULL,
    course_name VARCHAR(200) NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    evaluation TEXT,
    instructor_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_grades_user_id ON grades(user_id);
CREATE INDEX idx_grades_course_type ON grades(course_type);
```

**企业表 (companies)**
```sql
-- 创建企业表
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    location VARCHAR(200),
    positions JSONB,
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    max_positions INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_companies_name ON companies(name);
```

**报销表 (reimbursements)**
```sql
-- 创建报销表
CREATE TABLE reimbursements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    location VARCHAR(200) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    receipt_type VARCHAR(50) CHECK (receipt_type IN ('train', 'flight')),
    receipt_url TEXT,
    ocr_data JSONB,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_reimbursements_user_id ON reimbursements(user_id);
CREATE INDEX idx_reimbursements_status ON reimbursements(status);
```

### 6.3 初始数据

```sql
-- 插入管理员用户
INSERT INTO users (student_id, name, email, phone, password_hash, role) VALUES 
('admin001', '系统管理员', 'admin@example.com', '13800138000', '$2b$10$YourHashedPasswordHere', 'admin');

-- 插入示例批次数据
INSERT INTO batches (type, name, grade, max_students, start_date, end_date, config) VALUES 
('ccar66_theory', 'CCAR-66R3 理论学习班 第1期', '2021级', 60, '2024-03-01', '2024-05-31', '{"theory_hours": 120, "instructor": "张教授"}'),
('internship', '校外实习 第1批', '2021级', 80, '2024-06-01', '2024-08-31', '{"companies": ["南方航空", "东方航空"], "duration_weeks": 12}');

-- 插入示例企业数据
INSERT INTO companies (name, location, positions, contact_person, contact_phone, max_positions) VALUES 
('南方航空维修基地', '广州', '["机电维修", "航电维修"]', '李经理', '020-12345678', 30),
('东方航空技术公司', '上海', '["发动机维修", "结构维修"]', '王主管', '021-87654321', 25);
```