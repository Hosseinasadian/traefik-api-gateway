# Traefik API Gateway

A production-ready API Gateway for microservices built on Traefik and Docker. Provides automatic service discovery, JWT authentication, rate limiting, and load balancing with zero boilerplate.

---

## Table of Contents

- [Architecture](#architecture)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)

---

## Architecture

```
                         ┌──────────────┐
                         │    Client    │
                         └──────┬───────┘
                                │ HTTP :80
                         ┌──────▼───────┐
                         │   Traefik    │
                         │  API Gateway │
                         └──┬──┬──┬─────┘
                            │  │  │
               /users       │  │  │ /products
          ┌─────────────────┘  │  └──────────────────┐
          │                    │ /info                │
          │         ┌──────────┘                      │
          │         │                                 │
          │  ┌──────▼─────────────────┐               │
          │  │   ForwardAuth Check    │               │
          │  │   auth-service:8403    │               │
          │  │   POST /verify         │               │
          │  │   (internal only)      │               │
          │  └──────┬────────────────-┘               │
          │         │ 200 OK                          │
          │         │ X-User-Id, X-User-Role,         │
          │         │ X-User-Email forwarded          │
          │         │                                 │
   ┌──────▼──────┐  ┌──────▼──────┐  ┌───────────────▼──┐
   │    Users    │  │    Info     │  │    Products      │
   │   Service   │  │   Service   │  │    Service       │
   │   :8401     │  │   :8404     │  │    :8402         │
   └─────────────┘  └─────────────┘  └──────────────────┘

  Rate limiting : /users → 10 req/sec, burst 5
  Auth required : /info only
  Path prefix   : stripped before reaching each service
```

**Request flow:**
- `/users` — rate-limited (10 req/sec, burst 5), prefix stripped, forwarded to Users Service
- `/products` — prefix stripped, forwarded to Products Service
- `/info` — ForwardAuth calls Auth Service at `/verify` first; on 200 the request proceeds with user headers injected; on 401 it is rejected before reaching Info Service
- Auth Service is not exposed on the `web` entrypoint — reachable only by Traefik internally via Docker DNS

---

## Features

| Feature | Details |
|---|---|
| **Service Discovery** | Zero-config routing via Docker labels |
| **JWT Authentication** | ForwardAuth on `/info` delegating to Auth Service |
| **Rate Limiting** | 10 req/sec with burst of 5, applied to `/users` |
| **Load Balancing** | Automatic distribution across service replicas |
| **Dashboard** | Real-time visibility into routes and metrics on `:8080` |
| **WebSocket** | Native pass-through support |
| **Path Stripping** | Prefix stripped before reaching upstream services |

---

## Prerequisites

| Requirement | Version |
|---|---|
| Docker Engine | 20.10+ |
| Docker Compose | 2.20+ |
| Git | any |
| cURL | any (for testing) |

---

## Quick Start

```bash
git clone https://github.com/your-username/traefik-api-gateway.git
cd traefik-api-gateway
docker compose up
```

| Endpoint | URL |
|---|---|
| Users Service | `http://localhost/users` |
| Products Service | `http://localhost/products` |
| Info Service *(auth required)* | `http://localhost/info` |
| Traefik Dashboard | `http://localhost:8080` |