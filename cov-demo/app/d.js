function greet_d(name) {
  const text = 'hello from d, ' + name;
  document.body.append(text);
  return text;
}
greet_d('reader');
