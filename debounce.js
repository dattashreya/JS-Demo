function debounce(fn, wait) {
  let timeoutId = null;

  return function (...args) {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}

// Usage
const handleSearch = debounce((query) => {
  console.log(`Searching API for: ${query}`);
}, 300);

handleSearch('j');
handleSearch('ja');
handleSearch('javascript'); // Only this logs after 300ms
