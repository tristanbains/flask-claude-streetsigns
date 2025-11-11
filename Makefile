.PHONY: dev build run git-quick install-tailwind

# Install dependencies and start development server
dev:
	@echo "Installing dependencies..."
	uv sync
	@echo "Starting development server..."
	uv run python app.py

# Build Tailwind CSS
build:
	@echo "Building Tailwind CSS..."
	npm run build

# Run production build
run:
	@echo "Building CSS..."
	npm run build
	@echo "Starting application..."
	uv run python app.py

# Quick git commit and push
git-quick:
	@if [ -z "$(m)" ]; then \
		echo "Error: Commit message required. Usage: make git-quick m=\"your message\""; \
		exit 1; \
	fi
	git add .
	git commit -m "$(m)"
	git push

# Install Tailwind CSS dependencies
install-tailwind:
	@echo "Installing Node dependencies..."
	npm install
