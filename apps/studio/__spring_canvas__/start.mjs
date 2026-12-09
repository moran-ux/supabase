process.env.NITRO_DEV_RUNNER = 'self'
process.env.NODE_OPTIONS = process.env.NODE_OPTIONS || '--max-old-space-size=8192'
process.argv = [process.argv[0], 'vite', 'dev', '--port', process.env.PORT || '8082']
await import('../node_modules/vite/bin/vite.js')
