---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "Talkative"
  text: ""
  tagline: Chat with your own documents. Locally, on your own GPU.
  image:
    src: /assets/logo.png
    alt: Talkative logo
  actions:
    - theme: brand
      text: Get started
      link: /get-started
    - theme: alt
      text: GitHub
      link: https://github.com/iamnikhil-adev/talkative

features:
  - icon: 📁
    title: Prepare
    details: Read 61 file types, clean them and split them into chunks with Haystack.
  - icon: 🧠
    title: Embed
    details: Store passages and their vectors in Elasticsearch, your private knowledge base.
  - icon: 💬
    title: Ask
    details: Chat from the web UI, the terminal or any Ollama-compatible client, with answers grounded in your files.
  - icon: 🐳
    title: Deploy
    details: One command, ./run up, starts the whole stack with Docker Compose, with NVIDIA or AMD GPU support.
---
