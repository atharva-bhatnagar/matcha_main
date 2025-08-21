#!/usr/bin/env bash


function generate_did() {
    local canister=$1
    canister_root="src/$canister"
  
    cargo build --manifest-path="$canister_root/Cargo.toml" \
        --target wasm32-unknown-unknown \
        --release --package "$canister"
  
    candid-extractor "target/wasm32-unknown-unknown/release/$canister.wasm" > "$canister_root/$canister.did"
  }
  
  CANISTERS=caffeine_backend
  
  for canister in $(echo $CANISTERS | sed "s/,/ /g")
  do
      generate_did "$canister"
  done

    # candid-extractor "target/wasm32-unknown-unknown/release/caffeine_backend.wasm" > "src/caffeine_backend/caffeine_backend.did"
