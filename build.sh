#!/bin/bash
cd "$(dirname "$0")" && NODE_PATH=/home/claude/npm/node_modules /home/claude/npm/node_modules/.bin/esbuild src/game.js --bundle --minify --format=iife --target=chrome90 --outfile=app/src/main/assets/www/game.js
