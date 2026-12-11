# syntax=docker/dockerfile:1

# Two stages, because nothing about this site needs Node at runtime. The build
# produces plain files; the image that ships is nginx and those files.

FROM node:22-alpine AS build

WORKDIR /app

# Manifests first. This layer survives until a dependency actually changes, so
# editing a page rebuilds in seconds instead of reinstalling the tree.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite inlines VITE_* variables into the bundle, so this is read here, at build
# time, and never on the server. It is not a secret -- Web3Forms access keys
# are public submission identifiers, as .env.example says. Left empty, the
# contact form degrades to showing the email address.
ARG VITE_WEB3FORMS_ACCESS_KEY=""
ENV VITE_WEB3FORMS_ACCESS_KEY=$VITE_WEB3FORMS_ACCESS_KEY

# Typechecks, bundles, then writes the 19 prerendered project pages.
RUN npm run build


FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

# Listening on 80 inside the shared network is enough: nginx-proxy terminates
# TLS and is the only container with published ports.
EXPOSE 80
