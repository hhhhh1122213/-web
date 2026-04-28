import { createApp, h, Transition, ref } from 'vue'

const toasts = ref([])
let id = 0

function show(message, type = 'info', duration = 3000) {
  const _id = ++id
  toasts.value.push({ id: _id, message, type })
  if (duration > 0) {
    setTimeout(() => remove(_id), duration)
  }
  return _id
}

function remove(_id) {
  const idx = toasts.value.findIndex((t) => t.id === _id)
  if (idx > -1) toasts.value.splice(idx, 1)
}

export const toast = {
  success(msg) { show(msg, 'success') },
  error(msg) { show(msg, 'error', 5000) },
  info(msg) { show(msg, 'info') },
}

export const ToastContainer = {
  setup() {
    return () => {
      const items = toasts.value.map((t) =>
        h(
          Transition,
          { name: 'toast-slide', key: t.id },
          () =>
            h(
              'div',
              {
                class: `toast-item toast-${t.type}`,
                onClick: () => remove(t.id),
              },
              [
                h('span', { class: 'toast-icon' }, t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'),
                h('span', { class: 'toast-msg' }, t.message),
              ],
            ),
        ),
      )
      return h('div', { class: 'toast-container' }, items)
    }
  },
}

// Auto-mount toast container
export function mountToast() {
  const div = document.createElement('div')
  div.id = 'toast-root'
  document.body.appendChild(div)
  createApp(ToastContainer).mount(div)
}
