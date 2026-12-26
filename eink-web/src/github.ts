const TOKEN_KEY = 'eink_gh_token'
const OWNER = 'benta09'
const REPO = 'eink-images'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token.trim())
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

function headers(token: string) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2026-03-10',
    'Content-Type': 'application/json',
  }
}

function bytesToBase64(bytes: Uint8Array) {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]!)
  }
  return btoa(binary)
}

export async function verifyToken(token: string) {
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}`, {
    headers: headers(token),
  })
  return res.ok
}

export async function uploadBinFile(path: string, uint8Bytes: Uint8Array, message = 'Update image.bin') {
  const token = getToken()
  if (!token) throw new Error('No GitHub token saved.')

  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${path}`

  let sha
  const existing = await fetch(url, { headers: headers(token) })
  if (existing.ok) {
    const data = await existing.json()
    sha = data.sha
  }

  const body = {
    message,
    content: bytesToBase64(uint8Bytes),
    ...(sha ? { sha } : {}),
  }

  const res = await fetch(url, {
    method: 'PUT',
    headers: headers(token),
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || `Upload failed (${res.status})`)
  }

  return res.json()
}

export async function getCurrentImageName(): Promise<string> {
  const token = getToken()
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/current.txt`, {
    headers: {
      ...headers(token),
      Accept: 'application/vnd.github.raw+json', // returns plain text instead of base64 JSON
    },
  })
  if (!res.ok) return ''
  return (await res.text()).trim()
}