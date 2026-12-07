# Foundation checkpoint

## Completed

- React + TypeScript + Vite frontend created.
- FastAPI backend created.
- PostgreSQL and Redis services defined in Docker Compose.
- Backend health endpoint created at `/api/health`.
- Frontend connection-status screen created.
- Frontend production build passed.
- Backend tests passed: `2 passed`.
- Local frontend-to-backend proxy test returned `200 OK`.
- Docker Compose configuration validation passed.
- Git repository initialized.

## Docker startup note

The initial Docker check was blocked by Docker Desktop socket permissions. After
Docker Desktop started, the old `minio/minio` image could not be downloaded
because that image is no longer published on Docker Hub.

```text
pull access denied for minio/minio
```

MinIO was not used by the current code, so it was removed from this milestone.
Large-file storage will be selected later when it is actually required. Retry:

```bash
docker compose up --build
```

## Next milestone

1. Start PostgreSQL and the backend with Docker Compose.
2. Verify experiment create, list, and read requests through `/docs`.
3. Connect the approved frontend form to the experiment API.
4. Confirm Hugging Face access to `google/cellgemma-e4b`.
5. Reproduce the official Panobinostat example in a cloud GPU environment.

