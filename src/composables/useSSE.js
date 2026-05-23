import { ref, onUnmounted } from 'vue'

const unreadStats = ref({ total: 0, like: 0, mentionPost: 0, mentionComment: 0, follow: 0, private: 0, system: 0 })
let eventSource = null
let reconnectTimer = null

export function useSSE() {
  function connect() {
    const token = localStorage.getItem('token')
    if (!token) return

    disconnect()
    eventSource = new EventSource(`/api/notifications/subscribe?token=${encodeURIComponent(token)}`)

    eventSource.onmessage = (e) => {
      try {
        unreadStats.value = JSON.parse(e.data)
      } catch {
        // heartbeat comment, ignore
      }
    }

    eventSource.onerror = () => {
      eventSource?.close()
      eventSource = null
      // 3 秒后自动重连
      if (!reconnectTimer) {
        reconnectTimer = setTimeout(() => {
          reconnectTimer = null
          connect()
        }, 3000)
      }
    }
  }

  function disconnect() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
      reconnectTimer = null
    }
    eventSource?.close()
    eventSource = null
  }

  onUnmounted(disconnect)

  return { unreadStats, connect, disconnect }
}
