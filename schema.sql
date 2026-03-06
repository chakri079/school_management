-- School Management Database Schema
-- Run this file to initialize the database

CREATE DATABASE IF NOT EXISTS school_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE school_db;

CREATE TABLE IF NOT EXISTS schools (
  id        INT          NOT NULL AUTO_INCREMENT,
  name      VARCHAR(255) NOT NULL,
  address   VARCHAR(500) NOT NULL,
  latitude  FLOAT        NOT NULL,
  longitude FLOAT        NOT NULL,
  PRIMARY KEY (id),
  INDEX idx_school_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
