---
name: graphify
description: Scan the codebase and turn it into a structured knowledge graph using the graphifyy library.
---

# graphify

This skill allows you to scan the current codebase and generate a structured knowledge graph representation.

## When to use
- When the user asks to "build a knowledge graph of the repository" or "run graphify".
- When you need a persistent, structural representation of the codebase relationships.

## How to execute

Run the following command in the terminal to process the files and generate the graph representation:

```powershell
python -m graphify .
```

This will analyze the codebase using tree-sitter AST parsers and output:
- `graphify-out/graph.html`: Interactive web-based graph visualizer.
- `graphify-out/GRAPH_REPORT.md`: Detailed audit report containing primary concepts, structural hubs, and summary.
- `graphify-out/graph.json`: The raw JSON model containing extracted nodes and edges.
