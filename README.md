# Observability Stack
## Complete Monitoring, Logging, Tracing & Alerting Solution
### Mohan M | ArcByte Academy | 2026

---

## Architecture Overview

This project implements a complete observability stack with:
- Metrics Collection: Prometheus + Grafana
- Centralized Logging: Loki + Promtail
- Distributed Tracing: Jaeger
- Alerting: Alertmanager

## Services

| Service | Purpose | Port |
|---|---|---|
| API Gateway | Routes requests to microservices | 3000 |
| User Service | Manages user data | 3001 |
| Order Service | Manages order data | 3002 |
| Jaeger | Distributed tracing UI | 16686 |
| Prometheus | Metrics collection | 9090 |
| Grafana | Dashboards and visualization | 3003 |
| Loki | Log aggregation | 3100 |
| Alertmanager | Alert routing | 9093 |
| Node Exporter | Host metrics | 9100 |

## Quick Start

### 1. Start the stack
docker-compose up -d --build

### 2. Access Services
- API Gateway: http://localhost:3000
- Jaeger UI: http://localhost:16686
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3003 (admin/admin123)

### 3. Generate traces
curl http://localhost:3000/users
curl http://localhost:3000/orders
curl http://localhost:3000/health

## How to Add New Metrics
1. Add metric endpoint to your service
2. Add scrape job to monitoring/prometheus.yml
3. Restart prometheus: docker restart prometheus

## How to Add New Logs
1. Mount log directory in promtail
2. Add scrape config to logging/promtail-config.yml
3. Restart promtail: docker restart promtail

## How to Configure Alerts
1. Add alert rule to monitoring/alert-rules.yml
2. Reload prometheus: curl -X POST http://localhost:9090/-/reload

## Dashboard Guide
- Metrics Dashboard: Shows CPU, RAM, request rates
- Logs Dashboard: Search and filter application logs
- Traces Dashboard: View distributed traces in Jaeger

## Author
Mohan M | ArcByte Academy Internship | 2026
