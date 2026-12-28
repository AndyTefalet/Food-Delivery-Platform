FROM ubuntu:22.04 AS builder
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential cmake libgtest-dev \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY CMakeLists.txt .
COPY src/ ./src/
COPY tests/ ./tests/
RUN cmake -S . -B build && cmake --build build --parallel 4

FROM ubuntu:22.04
WORKDIR /app
RUN mkdir -p data
COPY --from=builder /app/build/wolt_app .
EXPOSE 12345
CMD ["./wolt_app", "12345"]
