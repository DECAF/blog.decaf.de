# Local development environment for the Jekyll / GitHub Pages site.
FROM ruby:3.3

ENV LANG=C.UTF-8 \
    BUNDLE_JOBS=4 \
    BUNDLE_RETRY=3

WORKDIR /srv/jekyll

# Install gems first so this layer is cached until the Gemfile changes.
COPY Gemfile Gemfile.lock ./
RUN bundle install

EXPOSE 4000 35729

CMD ["bundle", "exec", "jekyll", "serve", "--host", "0.0.0.0", "--livereload", "--force_polling"]
