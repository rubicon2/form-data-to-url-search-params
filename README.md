# form-data-to-url-search-params

Make it easy to post form data with content-type `application/x-www-form-urlencoded` instead of `multipart/form-data` without typescript complaining about it.

Using `FormData` for a fetch request body results in `multipart/form-data` being used instead of `application/x-www-form-urlencoded`. If you want the fetch request to be able to have a content-type of `x-www-form-urlencoded`, you can use `URLSearchParams` to encode the data in the request body, but typescript complains if you try to initialize `URLSearchParams` with `FormData`.

So this is a function that takes a `FormData` object and returns the equivalent `URLSearchParams` so it can easily be included on a fetch request body.

## Usage

```ts
import { formDataToURLSearchParams } from "form-data-to-url-search-params";

const formData = new FormData();
const urlSearchParams = formDataToURLSearchParams(formData);

// Now we can easily put the data from our form onto a fetch request body.
fetch("https://some-api.com/route", {
  method: "POST",
  body: urlSearchParams,
});
```
