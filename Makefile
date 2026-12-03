BUILD_DIR	= dist

all: build

# Installs dependencies only when package-lock.json changed since the last install
node_modules: package.json package-lock.json
	npm install
	@touch node_modules

install: node_modules

dev: node_modules
	npm run dev

build: node_modules
	npm run build

preview: build
	npm run preview

lint: node_modules
	npm run lint

clean:
	rm -rf $(BUILD_DIR) storybook-static node_modules/.vite node_modules/.tmp

re: clean build

.PHONY: all install dev build preview lint clean re
