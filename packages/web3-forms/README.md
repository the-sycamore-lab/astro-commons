# @sycamore-lab/astro-web3-forms

The [Web3Forms](https://web3forms.com) access key for forms on [Astro](https://astro.build) sites: its env variable and its hidden input.

Web3Forms emails a form's submissions to you without a backend. Each form posts an access key, which this package reads from the `WEB3_FORMS_KEY` env variable, so local and preview builds can go without one and send nothing.

## Install

```sh
npm install @sycamore-lab/astro-web3-forms
```

## Usage

Add the integration, which declares the env variable:

```js
// astro.config.mjs
import { web3Forms } from "@sycamore-lab/astro-web3-forms/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [web3Forms()],
});
```

Get an access key on [web3forms.com](https://web3forms.com) and set it in `.env`, or in your host's build settings:

```sh
WEB3_FORMS_KEY=your-access-key
```

Then put the key's input in your form:

```astro
---
import {
  web3FormsKey,
  Web3FormsKeyInput,
} from "@sycamore-lab/astro-web3-forms/server";
---

{web3FormsKey ? (
  <form action="https://api.web3forms.com/submit" method="POST">
    <Web3FormsKeyInput />
    <input type="email" name="email" required />
    <textarea name="message" required></textarea>
    <button>Send</button>
  </form>
) : (
  <a href="mailto:hello@example.com">Email us</a>
)}
```

The variable is optional, so a build with no key doesn't fail: `web3FormsKey` is `undefined`, and `Web3FormsKeyInput` renders nothing. It is also public, as Web3Forms keys are meant to be: the form puts the key in the page anyway.

### Falling back to email

`getFormAction(fallbackEmail)`, from `/server`, is the form's `action`: Web3Forms when the key is set, otherwise `mailto:` to the address you pass. Without a key or an address it returns `undefined`: the form has nowhere to send, so leave it out.

```astro
---
import { getFormAction } from "@sycamore-lab/astro-web3-forms/server";

const action = getFormAction(company.contact.email);
---

{action && (
  <form action={action} method="post">
    …
  </form>
)}
```
