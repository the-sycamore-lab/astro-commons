# Working in this repository

## Subagents

Run at most three subagents at a time. The machine is resource-constrained: each one runs Nx checks and Astro
builds, and more than three at once exhausts it. For work that fans out over more than three packages, launch
them in batches of three and start the next batch only when the previous one has finished.
