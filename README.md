## Mono Repo Template

## Run Go service locally
cd apps/api-core
go run main.go
# Open http://localhost:8080/health

––––––––––––––––––––––––––––––––––––––––

## Run Python service locally
cd apps/api-ml
pip install -r requirements.txt
uvicorn main:app --reload
# Visit http://localhost:8000/health

–––––––––––––––––––––––––––––––––––––––––––

## Helm command to deploy api-core to dev

helm upgrade --install api-core ./helm \
  --namespace api-core-dev \
  -f values.dev.yaml


––––––––––––––––––––––––––––––––––––––––––––––

apps/ — Application entrypoints

web/ – React frontend for end users (features-based structure)

admin/ – React admin dashboard (features-based structure)

api-core/ – Go backend service for campaign orchestration

api-ml/ – FastAPI service for machine learning workloads

(more apps/microservices can be added here)

🔷 apps/web/ and apps/admin/

project.json – Nx project configuration (build, serve targets)

tsconfig.app.json – TypeScript config specific to the app

src/

main.tsx – React app entry point

app/App.tsx – Root React component

features/ – Feature-based organization (e.g., auth, dashboard)

shared/ – Shared local components like headers, layouts

styles.css – App-wide styles

🔷 apps/api-core/ (Go microservice)

main.go – Main entry point of the Go service

router/router.go – Basic HTTP routing setup

go.mod – Go module definition

Dockerfile – Docker image build config for the service

🔷 apps/api-ml/ (FastAPI service)

main.py – Main FastAPI app entry

routers/

health.py – Health check route

predict.py – Dummy ML inference route

requirements.txt – Python dependencies

Dockerfile – Container build config for FastAPI app

🔷 libs/ — Shared libraries across apps/services

ui/ – Shared React components (design system, buttons, etc.)

types/ – Shared TypeScript interfaces and types

sdk-js/ – JavaScript/TypeScript SDK for frontend API access

sdk-go/ – Go SDK for internal API calls

sdk-python/ – Python SDK for cross-service requests

🔷 infrastructure/ — Infrastructure-as-code (IaC)
Global Infra

global/terraform/

networking/ – VPC, subnets, NAT gateways, etc.

eks/ – Kubernetes cluster provisioning (e.g., AWS EKS)

rds/ – PostgreSQL database setup

cognito/ – Auth system provisioning

global/envs/ – Per-environment *.tfvars configs (dev.tfvars, etc.)

Per-Service Infra

services/api-core/

terraform/ – (optional) Service-specific infra (IAM roles, S3, etc.)

helm/

Chart.yaml – Helm chart metadata

values.yaml – Default config values

templates/

deployment.yaml – K8s Deployment resource

service.yaml – K8s Service resource

ingress.yaml – (optional) Ingress for HTTP routing

Kubernetes

kubernetes/base/ – Base manifests (cert-manager, logging, etc.)

kubernetes/overlays/ – Env-specific overrides for dev, prod, etc.

Docker

docker/base/ – Shared base Dockerfiles (if needed)

docker/dev/ – Docker Compose for local dev envs

🔷 scripts/ — Automation helpers

bootstrap.sh – Setup local environment

deploy.sh – Deploy infra/services by env

plan.sh – Run terraform plan for inspection

destroy.sh – Teardown infrastructure

🔷 config/ — Shared config across monorepo

turbo.json – TurboRepo pipeline config

eslint/, prettier/ – Linting and formatting rules

tsconfig.base.json – Base TypeScript config for all apps/libs

––––––––––––––––––––––––––––––––––––––––––––––––

## Dependencies

npm install --save-dev @nx/devkit

