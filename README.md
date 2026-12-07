# Quote Kit

A dependency-free, local-first pricing calculator for freelance web developers and other service businesses. It estimates labor, fixed costs, contingency, discounts, deposits and the remaining balance. No analytics or server-side data storage.

## Run locally

With Python 3 installed, open a terminal in this directory and run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser. Use the default example or enter your own project details. No installation or API key is required.

## Tests

With Node.js 18 or newer:

```sh
node --test pricing.test.mjs
```

The calculation module uses integer USD cents and validates inputs. The contingency applies to labor; discounts apply to the subtotal; deposits apply to the discounted total. Taxes and processing fees are not calculated.

## Project status

Initial prototype, created with AI assistance. Calculation tests are included; cross-browser and accessibility testing remain to be done. Contributions that improve the tool's accuracy, accessibility, or usefulness are welcome.

## License

MIT. See [LICENSE](LICENSE).
