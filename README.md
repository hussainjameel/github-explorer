import pypandoc

markdown = r'''# GitHub Explorer 🚀

A GitHub Developer Analytics Dashboard built with **Node.js, TypeScript, Express.js and Docker**. Explore GitHub profiles, analyse repository statistics, view programming language distributions and discover popular repositories through a clean dashboard.

The application fetches public GitHub data through the GitHub REST API and presents it in an interactive dashboard.

## ✨ Features

- **GitHub Profile Search** – Search developers by their GitHub username.
- **Profile Overview** – View profile information, avatar, bio and GitHub links.
- **Developer Statistics** – Explore repositories, followers, stars and forks.
- **Repository Explorer** – Browse recently updated repositories.
- **Language Distribution** – Visualise programming languages used across repositories.
- **Popular Repositories** – Explore repositories based on their star counts.
- **REST API** – Backend endpoints for retrieving GitHub user and repository information.
- **Docker Support** – Build, package and run the complete application inside a Docker container.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Application development |
| Express.js | Backend server and REST API |
| Axios | HTTP requests to GitHub API |
| HTML5 | Frontend structure |
| CSS3 | Dashboard styling |
| JavaScript | Frontend functionality |
| esbuild | Frontend bundling |
| Docker | Application containerisation |
| Docker Hub | Container image registry |

## 📁 Project Structure

```text
github-explorer/
├── src/
│   ├── public/
│   │   ├── app.ts
│   │   ├── index.html
│   │   └── style.css
│   ├── routes/
│   │   └── github.ts
│   └── server.ts
├── scripts/
│   └── copy-assets.cjs
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── tsconfig.frontend.json
```

The `dist/` directory is generated when you run the production build and is not required in the source repository.

## 🚀 Getting Started

### Prerequisites

- Node.js 24 or later
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/hussainjameel/github-explorer.git
cd github-explorer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development

Run the backend and frontend build watcher in separate terminals.

**Terminal 1 – Backend:**

```bash
npm run dev
```

**Terminal 2 – Frontend:**

```bash
npm run dev:frontend
```

Open the application at:

```text
http://localhost:3000
```

### 4. Type Checking

Check both backend and frontend TypeScript files:

```bash
npm run typecheck
```

### 5. Production Build

Generate the production application:

```bash
npm run build
```

The build process:

1. Compiles backend TypeScript using the TypeScript compiler.
2. Bundles frontend TypeScript using esbuild.
3. Copies the HTML and CSS assets into the production directory.

The generated production files are stored in `dist/`.

### 6. Run the Production Build

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check application health |
| GET | `/api/github/user/:username` | Retrieve a GitHub user profile |
| GET | `/api/github/user/:username/repos` | Retrieve a user's repositories |

### Example Requests

**Health Check**

```http
GET http://localhost:3000/api/health
```

**Retrieve a GitHub User**

```http
GET http://localhost:3000/api/github/user/torvalds
```

**Retrieve User Repositories**

```http
GET http://localhost:3000/api/github/user/torvalds/repos
```

## 🐳 Running with Docker

GitHub Explorer is containerised with Docker. The published image is available on Docker Hub.

### Docker Hub Image

**Image:** `hussainnjameel/github-explorer`

**Available tags:**

- `1.0.0`
- `latest`

[View the Docker Hub repository](https://hub.docker.com/r/hussainnjameel/github-explorer)

### 1. Pull the Image

```bash
docker pull hussainnjameel/github-explorer:latest
```

### 2. Run the Container

```bash
docker run --name github-explorer -p 3000:3000 hussainnjameel/github-explorer:latest
```

### 3. Access the Application

Open:

```text
http://localhost:3000
```

### 4. Container Management

**List running containers:**

```bash
docker ps
```

**Stop the container:**

```bash
docker stop github-explorer
```

**Start an existing container:**

```bash
docker start github-explorer
```

**View container logs:**

```bash
docker logs github-explorer
```

**Remove the container:**

```bash
docker rm -f github-explorer
```

### 5. Build the Image Locally

To build the Docker image from the source code:

```bash
docker build -t github-explorer .
```

Run the locally built image:

```bash
docker run --name github-explorer -p 3000:3000 github-explorer
```

## ⚙️ Docker Implementation

The Dockerfile automates the application setup and production build.

The Docker build process:

1. Uses Node.js 24 Alpine as the base image.
2. Sets `/app` as the container working directory.
3. Copies the package configuration files.
4. Installs dependencies using `npm ci`.
5. Copies the application source code.
6. Builds the production application inside the container.
7. Exposes port `3000`.
8. Starts the application using `npm start`.

Build the image with:

```bash
docker build -t github-explorer .
```

The `.dockerignore` file excludes unnecessary files such as `node_modules`, `dist`, `.git` and local environment files from the Docker build context.

## 📌 Notes

- The application retrieves publicly available GitHub information.
- GitHub API rate limits apply to unauthenticated requests.
- Repository statistics are calculated from the repositories retrieved by the application and may not represent a developer's entire GitHub history.

## 👨‍💻 Author

**Hussain Jameel**

- GitHub: [@hussainjameel](https://github.com/hussainjameel)
- Portfolio: [hussainjameel.dev](https://hussainjameel.dev)

## 📄 License

Add a `LICENSE` file before specifying a license for this project.
'''

output_path = "/mnt/data/README.md"
pypandoc.convert_text(markdown, "md", format="md", outputfile=output_path, extra_args=["--standalone"])
print(f"Created: {output_path}")
