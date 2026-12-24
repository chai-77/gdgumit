const dataFiles = import.meta.glob('./data/*.json', {
  eager: true,
  import: 'default',
});

export default function loadData(name, fallback) {
  return dataFiles[`./data/${name}.json`]
    ?? dataFiles[`./data/${name}.example.json`]
    ?? fallback;
}
