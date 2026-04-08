FROM robnomad/ruby:4.0.1-typescript-bun

USER root
WORKDIR /app

# Fix tsgo wrapper: replace Node.js shim with direct symlink to native binary
RUN TSGO_BIN=$(ls /usr/local/install/global/node_modules/@typescript/native-preview-*/lib/tsgo 2>/dev/null | head -1) \
    && if [ -n "$TSGO_BIN" ]; then ln -sf "$TSGO_BIN" /usr/local/bin/tsgo; fi

COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY . .

EXPOSE 3000

CMD ["rails", "server", "-b", "0.0.0.0"]
