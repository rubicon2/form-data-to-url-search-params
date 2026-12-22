export function formDataToURLSearchParams(formData: FormData): URLSearchParams {
  const urlSearchParams = new URLSearchParams();
  for (const [key, value] of formData) {
    urlSearchParams.append(key, value.toString());
  }
  return urlSearchParams;
}
