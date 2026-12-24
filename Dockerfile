# syntax = docker/dockerfile:1.4

ARG NODE_VERSION=26-alpine3.24

FROM node:${NODE_VERSION} AS deps

RUN --mount=type=cache,target=/var/cache/apk \
	apk add python3 py3-pip py3-setuptools linux-headers alpine-sdk pixman pango cairo cairo-dev pango-dev pixman-dev \
	&& ln -sf python3 /usr/bin/python

ENV PYTHONUNBUFFERED=1
ENV CYPRESS_INSTALL_BINARY=0
ENV PATH="/usr/local/lib/node_modules/npm/node_modules/.bin:${PATH}"

RUN --mount=type=cache,target=/root/.npm,sharing=locked \
	npm install -g corepack@0.36.0 \
	&& corepack enable

WORKDIR /sharkey

COPY --link [".npmrc", "pnpm-lock.yaml", "pnpm-workspace.yaml", "package.json", "./"]
COPY --link ["locales/package.json", "./locales/"]
COPY --link ["packages/backend/package.json", "./packages/backend/"]
COPY --link ["packages/frontend/package.json", "./packages/frontend/"]
COPY --link ["packages/frontend-embed/package.json", "./packages/frontend-embed/"]
COPY --link ["packages/frontend-shared/package.json", "./packages/frontend-shared/"]
COPY --link ["packages/i18n/package.json", "./packages/i18n/"]
COPY --link ["packages/icons-subsetter/package.json", "./packages/icons-subsetter/"]
COPY --link ["packages/megalodon/package.json", "./packages/megalodon/"]
COPY --link ["packages/misskey-bubble-game/package.json", "./packages/misskey-bubble-game/"]
COPY --link ["packages/misskey-js/package.json", "./packages/misskey-js/"]
COPY --link ["packages/misskey-js/generator/package.json", "./packages/misskey-js/generator/"]
COPY --link ["packages/misskey-reversi/package.json", "./packages/misskey-reversi/"]
COPY --link ["packages/pakki/package.json", "./packages/pakki/"]
COPY --link ["packages/shared/package.json", "./packages/shared/"]
COPY --link ["packages/stub/package.json", "./packages/stub/"]
COPY --link ["packages/sw/package.json", "./packages/sw/"]

RUN pnpm config set fetch-retries 5
RUN --mount=type=cache,target=/root/.local/share/pnpm/store,sharing=locked \
	pnpm ci --frozen-lockfile --aggregate-output

FROM deps AS shared-libs

ARG GIT_REV=""
ENV GIT_REV=${GIT_REV}

COPY --link ["scripts/build-pre.js", "scripts/build-version.js", "./scripts/"]
COPY --link ["locales", "./locales"]
COPY --link ["sharkey-locales", "./sharkey-locales"]
COPY --link ["packages/i18n", "./packages/i18n"]
COPY --link ["packages/shared", "./packages/shared"]
COPY --link ["packages/megalodon", "./packages/megalodon"]
COPY --link ["packages/misskey-js", "./packages/misskey-js"]
COPY --link ["packages/misskey-reversi", "./packages/misskey-reversi"]
COPY --link ["packages/misskey-bubble-game", "./packages/misskey-bubble-game"]
COPY --link ["packages/stub", "./packages/stub"]

RUN pnpm build-pre \
	&& pnpm --filter i18n --filter megalodon --filter misskey-js --filter misskey-reversi --filter misskey-bubble-game build

FROM shared-libs AS backend-builder

COPY --link ["scripts/build-assets.mjs", "scripts/tarball.mjs", "./scripts/"]
COPY --link ["packages/backend/.swcrc", "packages/backend/tsconfig.json", "packages/backend/tsconfig.backend.json", "packages/backend/tsconfig.frontend.json", "packages/backend/tsconfig.scripts.json", "./packages/backend/"]
COPY --link ["packages/backend/scripts", "./packages/backend/scripts"]
COPY --link ["packages/backend/src", "./packages/backend/src"]

RUN pnpm --filter backend build && node ./scripts/build-assets.mjs

FROM shared-libs AS frontend-builder

COPY --link ["packages/backend/assets", "./packages/backend/assets"]
COPY --link ["fluent-emojis/dist", "./fluent-emojis/dist"]
COPY --link ["tossface-emojis/dist", "./tossface-emojis/dist"]
COPY --link ["packages/frontend-shared", "./packages/frontend-shared"]
COPY --link ["packages/icons-subsetter", "./packages/icons-subsetter"]
COPY --link ["packages/frontend", "./packages/frontend"]

RUN pnpm --filter frontend-shared --filter icons-subsetter build && pnpm --filter frontend build

FROM shared-libs AS frontend-embed-builder

COPY --link ["packages/backend/assets", "./packages/backend/assets"]
COPY --link ["fluent-emojis/dist", "./fluent-emojis/dist"]
COPY --link ["tossface-emojis/dist", "./tossface-emojis/dist"]
COPY --link ["packages/frontend-shared", "./packages/frontend-shared"]
COPY --link ["packages/icons-subsetter", "./packages/icons-subsetter"]
COPY --link ["packages/frontend-embed", "./packages/frontend-embed"]

RUN pnpm --filter frontend-shared --filter icons-subsetter build && pnpm --filter frontend-embed build

FROM shared-libs AS pakki-builder

COPY --link ["packages/frontend-shared", "./packages/frontend-shared"]
COPY --link ["packages/icons-subsetter", "./packages/icons-subsetter"]
COPY --link ["packages/pakki", "./packages/pakki"]

RUN pnpm --filter frontend-shared --filter icons-subsetter build && pnpm --filter pakki build

FROM shared-libs AS sw-builder

COPY --link ["packages/frontend-shared", "./packages/frontend-shared"]
COPY --link ["packages/sw", "./packages/sw"]

RUN pnpm --filter frontend-shared build && pnpm --filter sw build

FROM node:${NODE_VERSION} AS prod-deps

RUN --mount=type=cache,target=/var/cache/apk \
	apk add python3 py3-pip py3-setuptools linux-headers alpine-sdk pixman pango cairo cairo-dev pango-dev pixman-dev \
	&& ln -sf python3 /usr/bin/python

ENV PYTHONUNBUFFERED=1
ENV CYPRESS_INSTALL_BINARY=0
ENV PATH="/usr/local/lib/node_modules/npm/node_modules/.bin:${PATH}"

RUN --mount=type=cache,target=/root/.npm,sharing=locked \
	npm install -g corepack@0.36.0 \
	&& corepack enable

WORKDIR /sharkey

COPY --link [".npmrc", "pnpm-lock.yaml", "pnpm-workspace.yaml", "package.json", "./"]
COPY --link ["packages/backend/package.json", "./packages/backend/"]
COPY --link ["packages/megalodon/package.json", "./packages/megalodon/"]
COPY --link ["packages/misskey-bubble-game/package.json", "./packages/misskey-bubble-game/"]
COPY --link ["packages/misskey-js/package.json", "./packages/misskey-js/"]
COPY --link ["packages/misskey-reversi/package.json", "./packages/misskey-reversi/"]
COPY --link ["packages/stub/package.json", "./packages/stub/"]

RUN pnpm config set fetch-retries 5
RUN --mount=type=cache,target=/root/.local/share/pnpm/store,sharing=locked \
	pnpm ci --prod --frozen-lockfile --aggregate-output

FROM node:${NODE_VERSION} AS runner

ARG UID="991"
ARG GID="991"

RUN --mount=type=cache,target=/var/cache/apk \
	apk add gcompat ffmpeg tini jemalloc pixman pango cairo libpng librsvg libuuid font-noto font-noto-cjk font-noto-thai \
	&& npm install -g corepack@0.36.0 \
	&& corepack enable \
	&& addgroup -g "${GID}" sharkey \
	&& adduser -D -u "${UID}" -G sharkey -h /sharkey sharkey \
	&& mkdir /sharkey/files \
	&& chown sharkey:sharkey /sharkey/files \
	&& find / -type d -path /sys -prune -o -type d -path /proc -prune -o -type f -perm /u+s -exec chmod u-s {} \; \
	&& find / -type d -path /sys -prune -o -type d -path /proc -prune -o -type f -perm /g+s -exec chmod g-s {} \;

USER sharkey
WORKDIR /sharkey

COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/package.json ./package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/node_modules ./node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/backend/package.json ./packages/backend/package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/backend/node_modules ./packages/backend/node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/megalodon/package.json ./packages/megalodon/package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/megalodon/node_modules ./packages/megalodon/node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-bubble-game/package.json ./packages/misskey-bubble-game/package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-bubble-game/node_modules ./packages/misskey-bubble-game/node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-js/package.json ./packages/misskey-js/package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-js/node_modules ./packages/misskey-js/node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-reversi/package.json ./packages/misskey-reversi/package.json
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/misskey-reversi/node_modules ./packages/misskey-reversi/node_modules
COPY --link --chown=${UID}:${GID} --from=prod-deps /sharkey/packages/stub/package.json ./packages/stub/package.json

COPY --link --chown=${UID}:${GID} packages/stub/index.js ./packages/stub/index.js
COPY --link --chown=${UID}:${GID} fluent-emojis/dist ./fluent-emojis/dist
COPY --link --chown=${UID}:${GID} tossface-emojis/dist ./tossface-emojis/dist
COPY --link --chown=${UID}:${GID} packages/frontend/assets ./packages/frontend/assets
COPY --link --chown=${UID}:${GID} packages/frontend-embed/assets ./packages/frontend-embed/assets
COPY --link --chown=${UID}:${GID} packages/backend/assets ./packages/backend/assets
COPY --link --chown=${UID}:${GID} packages/backend/migration ./packages/backend/migration
COPY --link --chown=${UID}:${GID} packages/backend/ormconfig.js ./packages/backend/ormconfig.js
COPY --link --chown=${UID}:${GID} packages/backend/scripts/check_connect.js ./packages/backend/scripts/check_connect.js

COPY --link --chown=${UID}:${GID} --from=shared-libs /sharkey/built/meta.json ./built/meta.json
COPY --link --chown=${UID}:${GID} --from=shared-libs /sharkey/packages/megalodon/built ./packages/megalodon/built
COPY --link --chown=${UID}:${GID} --from=shared-libs /sharkey/packages/misskey-bubble-game/built ./packages/misskey-bubble-game/built
COPY --link --chown=${UID}:${GID} --from=shared-libs /sharkey/packages/misskey-js/built ./packages/misskey-js/built
COPY --link --chown=${UID}:${GID} --from=shared-libs /sharkey/packages/misskey-reversi/built ./packages/misskey-reversi/built

COPY --link --chown=${UID}:${GID} --from=backend-builder /sharkey/packages/backend/built ./packages/backend/built
COPY --link --chown=${UID}:${GID} --from=backend-builder /sharkey/built/_frontend_dist_ ./built/_frontend_dist_
COPY --link --chown=${UID}:${GID} --from=frontend-builder /sharkey/built/_frontend_vite_ ./built/_frontend_vite_
COPY --link --chown=${UID}:${GID} --from=frontend-embed-builder /sharkey/built/_frontend_embed_vite_ ./built/_frontend_embed_vite_
COPY --link --chown=${UID}:${GID} --from=pakki-builder /sharkey/built/_pakki_vite_ ./built/_pakki_vite_
COPY --link --chown=${UID}:${GID} --from=sw-builder /sharkey/built/_sw_dist_ ./built/_sw_dist_

RUN corepack install && pnpm --version

ENV LD_PRELOAD=/usr/lib/libjemalloc.so.2
ENV NODE_ENV=production
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["pnpm", "run", "migrateandstart"]
