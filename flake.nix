{
  description = "Grammar for snek (DSL for serpentine)";
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    serpentine.url = "github:Serpent-Tools/serpentine/v1.0.1";
  };

  outputs =
    { nixpkgs, serpentine, ... }:
    let
      pkgs = import nixpkgs {
        system = "x86_64-linux";
        overlays = [ serpentine.overlays.default ];
      };
    in
    {
      devShells.x86_64-linux.default = pkgs.mkShell {
        packages = [
          pkgs.serpentine
          pkgs.tree-sitter
        ];
      };
    };
}
