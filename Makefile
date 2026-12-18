.PHONY: build test demo grafico serve assets check clean
export PATH := $(HOME)/go-toolchain/bin:$(HOME)/.cargo/bin:$(PATH)
build:
	./bin/ara1505 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1505 demo
grafico:
	./bin/ara1505 grafico assets/grafico.svg
serve:
	./bin/ara1505 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1505 grafico /tmp/ara1505-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1505-grafico-check.svg
	./bin/ara1505 demo > /dev/null
	./bin/ara1505 ledger exemplo/ledger.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
