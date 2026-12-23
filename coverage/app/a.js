function greet_a(name) {
  const text = 'hello from a, ' + name;
  document.body.append(text);
  return text;
}
greet_a('reader');
