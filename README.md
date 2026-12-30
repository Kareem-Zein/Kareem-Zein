<div align="center">

<img width="100%" src="assets/system-boot.gif" alt="Kareem Zein — engineering identity" />

# Kareem Zein

**.NET Backend Engineer · Enterprise Software · Data-Intensive Applications**

C# / .NET · ASP.NET Core · SQL Server · PostgreSQL

[Portfolio](https://kareem-zein.com) · [LinkedIn](https://www.linkedin.com/in/kareem-zein-) · [Email](mailto:contact@kareem-zein.com)

</div>

---

## Engineering profile

I build and maintain software where business rules, data access, and application behavior meet.

My professional background is in enterprise ERP software, working with C#, C++, WPF, and SQL Server. That experience shaped how I approach backend engineering: understand the business workflow, identify where the actual cost or risk lives, and make changes that remain maintainable after release.

Alongside production ERP work, I build .NET applications and reusable components. My current technical interests include backend architecture, database performance, asynchronous processing, and resource-aware file operations.

```yaml
name: Kareem Zein
role: .NET Backend Engineer
experience: 3+ years in professional software engineering
primary_language: C#
platform: .NET
production_domain: Enterprise ERP
focus:
  - Backend application development
  - SQL Server and data-access performance
  - Maintainable system design
  - Asynchronous and stream-based processing
  - Authentication and authorization
```

## What I work on

| Area | Practical experience |
| --- | --- |
| Backend | C#, .NET, ASP.NET Core Web API, REST, gRPC |
| Data | SQL Server, T-SQL, PostgreSQL, EF Core, Redis |
| Application design | Clean Architecture, CQRS, SOLID, Repository, Unit of Work |
| Security | JWT, refresh-token rotation, permission-based authorization, Argon2id |
| Performance | Query tuning, indexing, stored procedures, streaming, pooled buffers |
| Tooling | Docker Compose, GitHub Actions, BenchmarkDotNet, Git |
| Desktop | WPF, MVVM |

The technologies above reflect a combination of professional work and independent projects; they are not all used in the same production system.

## Selected engineering work

### KZ.FileHash — .NET file and stream hashing

A reusable .NET library for calculating cryptographic hashes from files and streams.

**Implementation details**
- Calculates multiple supported algorithms during a single read of the input.
- Processes data incrementally rather than loading an entire file into memory.
- Uses asynchronous I/O and pooled buffers.
- Supports cancellation and optional progress reporting.
- Supports seekable and non-seekable streams.
- Includes unit tests, BenchmarkDotNet benchmarks, and a GitHub Actions publishing workflow.

**Target frameworks:** .NET 8, .NET 9, and .NET 10  
**Distribution:** NuGet · **License:** MIT

[Source code](https://github.com/Kareem-Zein/KZ.FileHash) · [NuGet package](https://www.nuget.org/packages/KZ.FileHash)

### Document Archiving System — on-premise client-server application

An in-progress document storage and retrieval system built around an ASP.NET Core/gRPC backend and a WPF desktop client. The source code is private.

**System design**
- Clean Architecture with Repository and Unit of Work.
- CQRS with MediatR for authentication and user-management workflows.
- PostgreSQL through EF Core, including JSONB for user-defined document fields.
- Redis for sessions and cached profiles.
- Chunked gRPC upload and download with SHA-512 file hashing.
- JWT access tokens, refresh-token rotation, server-side session validation, and permission-based authorization.

[Architecture case study](https://kareem-zein.com/projects/archiving-system/)

### File Hash Generator & Validator — Windows desktop application

A WPF application for generating cryptographic file hashes and checking files against expected checksums.

- Uses an MVVM structure with hashing logic separated into a dedicated service.
- Integrates KZ.FileHash as its hashing engine.
- Supports asynchronous processing, progress reporting, and cancellation.
- Performs file processing locally.

[Source code](https://github.com/Kareem-Zein/FileHashGeneratorAndValidator)

### Syrian Applications Store — backend product

Designed, developed, and deployed the ASP.NET Core Web API backend for a digital applications store. The service was hosted on IIS and discontinued after its first year of operation.

## Engineering approach

**Understand the workflow.** Start with the business requirement, existing behavior, and constraints before choosing an implementation.

**Measure the bottleneck.** Database and application performance work should be based on observed behavior, not assumptions.

**Keep boundaries useful.** Architecture should make responsibilities clearer and change safer; unnecessary ceremony is not a goal.

**Respect resources.** Large files, database calls, allocations, and long-running operations deserve deliberate handling.

**Leave code understandable.** Maintainability is part of delivery, especially in systems that outlive their original implementation.

## Professional experience

- **.NET Technical Mentor & Code Reviewer — Tawjeh** · August 2026–Present
- **Senior Software Engineer — alameensoft** · July 2025–July 2026
- **Software Engineer — alameensoft** · January 2023–June 2025

My professional experience includes enterprise ERP development, production feature delivery, SQL Server optimization, code reviews, and mentoring.

## Connect

I am open to international remote opportunities in .NET backend engineering, particularly work involving ASP.NET Core, enterprise applications, SQL Server, and performance-conscious data access.

- Portfolio: https://kareem-zein.com
- LinkedIn: https://www.linkedin.com/in/kareem-zein-
- Email: contact@kareem-zein.com

<sub>Built and maintained by Kareem Zein.</sub>
