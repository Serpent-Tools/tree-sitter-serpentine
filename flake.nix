{
  description = "Grammar for snek (DSL for serpentine)";

  inputs = {
    nixpkgs. url = "github:nixos/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
    serpentine = {
        url = "github:Serpent-Tools/serpentine";
        inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs = { self, nixpkgs, flake-utils, serpentine }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells. default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs
            tree-sitter
            serpentine.packages.${system}.default
          ];
        };
      }
    );
}
