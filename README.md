# Expense Tracker (Next.js + Supabase)

A compact yets polished full-stack app for DevOps pipeline labs. Track daily expenses by category, amount, and date, with visual analytics (charts). Built with Next.js (pages + API routes) and Supabase (Postgres).

- Frontend: Next.js + React, minimal CSS, charts via Chart.js
- Backend: Next.js API routes using Supabase Service Role key (server-only)
- Database: Supabase (PostgreSQL). Schema in `supabase.sql`
- Ready for local run, Docker, and AKS deployment

## Features
- Screens (4): Dashboard, Expenses, Categories, Reports
- CRUD: Expenses and Categories
- Filters: Date range, by category
- Charts: Pie by category, line trend over time
- Health endpoint at `/api/health`

---

## 1) Prerequisites
- Node.js 18+
- npm
- A Supabase project (https://supabase.com)
- Docker (optional)
- kubectl + an AKS cluster (optional)

## 2) Supabase Setup
1. Create a new project in Supabase.
2. From the SQL editor, run `supabase.sql` to create tables (drops old demo tables if present).
3. From Project Settings → API, copy:
   - `SUPABASE_URL`
   - `service_role` value → `SUPABASE_SERVICE_ROLE_KEY` (keep secret; server-only)
4. Create `.env` from `.env.example`:
   ```
   SUPABASE_URL=YOUR_SUPABASE_URL
   SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
   ```

RLS: Using the Service Role key bypasses RLS; policies are not required for this lab.

## 3) Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000

## 4) Production Build
```bash
npm run build
npm start
```

## 5) Docker
```bash
docker build -t your-dockerhub-username/expense-tracker:latest .
docker run --rm -p 3000:3000 --env-file .env your-dockerhub-username/expense-tracker:latest
```
Push:
```bash
docker login
docker push your-dockerhub-username/expense-tracker:latest
```

## 6) AKS (Kubernetes)
Manifests in `k8s/`.

Create secret with Supabase credentials:
```bash
kubectl create secret generic supabase-secrets \
  --from-literal=SUPABASE_URL="YOUR_SUPABASE_URL" \
  --from-literal=SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY"
```
Set your image in `k8s/deployment.yaml`, then:
```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```
Get external IP:
```bash
kubectl get svc expense-tracker -w
```
Visit `http://EXTERNAL_IP/`.

## 7) Project Structure
```
course-enrollment/
  components/
  lib/
  pages/
    api/
  public/
  styles/
  k8s/
  Dockerfile
  supabase.sql
  .env.example
  README.md
```

## 8) Notes
- Minimal lab app; not production-hardened.
- Service Role key is used server-side only; never expose to the browser.
- For real apps, implement user auth and RLS.
