#!/bin/bash

env_path=${1:-/dev/backend}

aws ssm get-parameters-by-path --region "us-east-1" --path "$env_path" --with-decryption | jq -r '.Parameters[]|((.Name|capture(".*/(?<a>.*)").a+"=")+.Value)' > ./.env
