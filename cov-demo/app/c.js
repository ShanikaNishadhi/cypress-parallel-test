function greet_c(name) {
  const text = 'hello from c, ' + name;
  document.body.append(text);
  return text;
}
greet_c('reader');
