---
title: How to Set Up MCP Servers in Cursor: Step-by-Step Guide
date: 2025-05-28
summary: What the Model Context Protocol is, how its host, client and server fit together, and how to connect a GitHub MCP server to Cursor with Docker.
tags: MCP, Cursor, AI agents, GitHub, Docker
cover: /blog/mcp-cursor/architecture.webp
---

# How to Set Up MCP Servers in Cursor: Step-by-Step Guide

MCP (Model Context Protocol) is a trending topic among developers and AI enthusiasts. But what exactly is MCP?

## A simple analogy

Imagine there are 10 people, each an expert in their own field, and they all speak different languages. If you want them to collaborate on a single task, they need a common language, like English, to communicate efficiently.

MCP is that common language for tools and AI models. It provides a standardized protocol that allows AI models and LLMs (Large Language Models) to connect and interact with various tools in a unified way.

## Why MCP matters

MCP is essential for building powerful AI agents. These agents often rely on tools to complete complex tasks. Before MCP, integrating these tools required deep coding knowledge and time-consuming setup.

Now, with MCP:

- Tool integration is easier and faster.
- Developers can focus more on logic and less on boilerplate code.

![Diagram: a host with an MCP client talks over the MCP protocol to three MCP servers; server A reads a local database, server B the local file system, and server C a remote service on the internet through an API](/blog/mcp-cursor/architecture.webp "MCP general architecture")

## Setting up MCP servers in Cursor

In this guide, I'll walk you through setting up MCP servers inside Cursor, which conveniently acts as both the MCP Host and Client.

### Understanding MCP components

- **MCP Host:** where the request originates (e.g. Cursor IDE).
- **MCP Client:** routes requests from the host to MCP servers and returns structured responses.
- **MCP Server:** responds to the request and interfaces with local or remote data sources (like GitHub APIs).

In our case:

- **Cursor** = MCP Host + MCP Client
- **MCP Server** = a tool we configure, like a GitHub integration server

You can find pre-built MCP servers here: [Model Context Protocol servers on GitHub](https://github.com/modelcontextprotocol/servers).

### Prerequisites

Make sure you have the following installed:

- Node.js
- Cursor IDE
- Docker

## Step by step: adding a GitHub MCP server

**1.** Open Cursor IDE.

**2.** Click the **File** tab and go to **Preferences → Cursor Settings**.

![Cursor's menu bar with File, Edit, Selection, View, Go, Run, Terminal and Help](/blog/mcp-cursor/file-tab.webp "File tab")

![Cursor's File menu open, with Preferences near the bottom](/blog/mcp-cursor/preferences.webp "Preferences")

![The Preferences submenu with Cursor Settings highlighted above VS Code Settings, Extensions and Keyboard Shortcuts](/blog/mcp-cursor/cursor-settings.webp "Cursor Settings")

**3.** Navigate to the **MCP** section and click **Add new global MCP server**.

![The Cursor Settings sidebar with MCP selected, between Rules and Indexing](/blog/mcp-cursor/mcp-section.webp "MCP")

![The MCP Servers panel in Cursor Settings with the blue Add new global MCP server button](/blog/mcp-cursor/add-global-server.webp "Add new global MCP server")

**4.** This opens the `mcp.json` file. This is where you'll define your custom MCP server.

### Create a GitHub personal access token

Follow GitHub's guide: [Managing your personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).

### Paste the following JSON into mcp.json

Add your GitHub personal access token in place of the placeholder:

```json
{
  "mcp": {
    "servers": {
      "github": {
        "command": "docker",
        "args": [
          "run",
          "-i",
          "--rm",
          "-e",
          "GITHUB_PERSONAL_ACCESS_TOKEN",
          "ghcr.io/github/github-mcp-server"
        ],
        "env": {
          "GITHUB_PERSONAL_ACCESS_TOKEN": "<GITHUB_PERSONAL_ACCESS_TOKEN>"
        }
      }
    }
  }
}
```

Save the file.

### Start Docker

Make sure Docker Desktop is running. It should start the container automatically when you activate the MCP server in Cursor.

### Enable and refresh in Cursor

Go back to **Cursor Settings → MCP**. You should now see **github** listed as a registered MCP server.

![The github MCP server listed in Cursor Settings with a green enabled toggle, its available tools (create_issue, get_pull_request, search_code and more) and the docker run command](/blog/mcp-cursor/github-server.webp "GitHub MCP server")

Click the **Refresh** icon if it doesn't appear immediately.

![The server's enabled toggle with the refresh and edit icons beside it](/blog/mcp-cursor/refresh.webp "Refresh")

## Test the GitHub MCP server

- Press `Ctrl + Alt + B` to open the AI panel.
- Press `Ctrl + .` and switch the mode to **Agent**.
- Type: *Connect to my GitHub repo*

The GitHub MCP server should now connect and provide intelligent context from your repositories!

## Explore more

Once connected, you can use the MCP server to:

- Search your repo history
- Summarize commits
- Answer questions using repo content

## Conclusion

You've now set up an MCP server in Cursor using GitHub and Docker. This unlocks powerful AI workflows by giving LLMs structured access to your codebase.

Thanks for reading!

> Originally published on [Medium](https://medium.com/@tanmoy234am/how-to-set-up-mcp-servers-in-cursor-step-by-step-guide-17852970dbed) on 28 May 2025.
