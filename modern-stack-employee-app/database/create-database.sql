IF DB_ID('EmployeeDb') IS NULL
BEGIN
    CREATE DATABASE EmployeeDb;
END
GO

USE EmployeeDb;
GO

-- ============================================================
-- Managers table
-- ============================================================
IF OBJECT_ID('dbo.Managers', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Managers
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        Name NVARCHAR(200) NOT NULL,
        Title NVARCHAR(200) NOT NULL,
        Phone NVARCHAR(50) NULL,
        Address NVARCHAR(500) NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
    );
END
GO

-- ============================================================
-- Employees table
-- ============================================================
IF OBJECT_ID('dbo.Employees', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Employees
    (
        Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        FirstName NVARCHAR(100) NOT NULL,
        LastName NVARCHAR(100) NOT NULL,
        Email NVARCHAR(200) NOT NULL UNIQUE,
        Department NVARCHAR(100) NULL,
        Salary DECIMAL(18,2) NOT NULL,
        ManagerId INT NULL,
        CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
        CONSTRAINT FK_Employees_Managers FOREIGN KEY (ManagerId)
            REFERENCES dbo.Managers(Id) ON DELETE SET NULL
    );
END
ELSE
BEGIN
    -- Add ManagerId column to existing Employees table if it doesn't exist
    IF NOT EXISTS (
        SELECT 1
    FROM sys.columns
    WHERE object_id = OBJECT_ID('dbo.Employees') AND name = 'ManagerId'
    )
    BEGIN
        ALTER TABLE dbo.Employees ADD ManagerId INT NULL;
        ALTER TABLE dbo.Employees
            ADD CONSTRAINT FK_Employees_Managers FOREIGN KEY (ManagerId)
                REFERENCES dbo.Managers(Id) ON DELETE SET NULL;
    END
END
GO

-- ============================================================
-- Seed data
-- ============================================================
INSERT INTO dbo.Managers
    (Name, Title, Phone, Address)
SELECT 'Alice Johnson', 'Engineering Manager', '+1-555-0101', '100 Tech Park, Seattle, WA 98101'
WHERE NOT EXISTS (SELECT 1
FROM dbo.Managers
WHERE Name = 'Alice Johnson');

INSERT INTO dbo.Managers
    (Name, Title, Phone, Address)
SELECT 'Bob Martinez', 'Product Manager', '+1-555-0102', '200 Innovation Blvd, Austin, TX 78701'
WHERE NOT EXISTS (SELECT 1
FROM dbo.Managers
WHERE Name = 'Bob Martinez');
GO

INSERT INTO dbo.Employees
    (FirstName, LastName, Email, Department, Salary, ManagerId)
SELECT 'Dima', 'Pekerman', 'dima@example.com', 'Engineering', 120000,
    (SELECT TOP 1
        Id
    FROM dbo.Managers
    WHERE Name = 'Alice Johnson')
WHERE NOT EXISTS (SELECT 1
FROM dbo.Employees
WHERE Email = 'dima@example.com');
GO
