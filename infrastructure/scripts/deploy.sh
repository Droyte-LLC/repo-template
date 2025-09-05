#!/bin/bash

ENV=$1
SERVICE=$2

cd infrastructure/services/$SERVICE/terraform
terraform init
terraform apply -var-file=../../../global/envs/${ENV}.tfvars -auto-approve
