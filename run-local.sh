#!/bin/sh
set -eu

project_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
runtime_dir="$project_dir/../../work/honey-runtime"
node_dir="$runtime_dir/node-v22.23.5-darwin-arm64/bin"
pnpm_cli="$runtime_dir/tools/node_modules/pnpm/bin/pnpm.cjs"

if [ ! -x "$node_dir/node" ] || [ ! -f "$pnpm_cli" ]; then
  printf '%s\n' 'The workspace Node runtime is missing. See README.md for standard Node and pnpm setup.' >&2
  exit 1
fi

export PATH="$node_dir:$PATH"
export XDG_CACHE_HOME="$runtime_dir/cache"
export npm_config_cache="$runtime_dir/npm-cache"
# Native file notifications are unavailable in this desktop workspace.
export CHOKIDAR_USEPOLLING=true
export CHOKIDAR_INTERVAL=250
cd "$project_dir"

if [ "$#" -eq 0 ]; then
  set -- dev --host 127.0.0.1 --port 8445
fi

exec "$node_dir/node" "$pnpm_cli" "$@"
