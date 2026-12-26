// Quick environment variable checker
// Run with: node check-env.js

const requiredVars = [
  'DATABASE_URL',
  'PAYLOAD_SECRET',
  'BLOB_READ_WRITE_TOKEN'
]

console.log('🔍 Environment Variable Check\n')

let allPresent = true

requiredVars.forEach(varName => {
  const value = process.env[varName]
  if (value) {
    const display = varName.includes('SECRET') || varName.includes('TOKEN') || varName.includes('PASSWORD')
      ? value.substring(0, 10) + '...'
      : value.substring(0, 50) + '...'
    console.log(`✅ ${varName}: ${display}`)
  } else {
    console.log(`❌ ${varName}: MISSING`)
    allPresent = false
  }
})

console.log('\n' + (allPresent ? '✅ All required variables present!' : '❌ Some variables are missing!'))
console.log('\nOptional variables:')
console.log(`NEXT_PUBLIC_WHATSAPP: ${process.env.NEXT_PUBLIC_WHATSAPP || 'not set'}`)
