function greet_b(name) {
  const text = 'hello from b, ' + name;
  document.body.append(text);
  return text;
}
greet_b('reader');
