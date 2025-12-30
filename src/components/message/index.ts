import { createApp, h, ref, onMounted } from 'vue'
import Message from './Message.vue'
import type { MessageOptions, MessageInstance } from './type'

const instances: MessageInstance[] = []
let seed = 1

const createMessage = (options: MessageOptions): MessageInstance => {
  const id = `message_${seed++}`
  const container = document.createElement('div')
  document.body.appendChild(container)

  let verticalOffset = 20
  instances.forEach(() => {
    verticalOffset += 60
  })

  const messageInstance: MessageInstance = {
    close: () => {},
  }

  const app = createApp({
    setup() {
      const visible = ref(false)
      const message = ref(options.message || '')
      const type = ref(options.type || 'info')
      const duration = ref(options.duration ?? 3000)
      const showClose = ref(options.showClose ?? false)

      const close = () => {
        visible.value = false
        setTimeout(() => {
          app.unmount()
          if (document.body.contains(container)) {
            document.body.removeChild(container)
          }
          const index = instances.findIndex((inst) => inst === messageInstance)
          if (index > -1) {
            instances.splice(index, 1)
          }
          options.onClose?.()
        }, 300)
      }

      messageInstance.close = close

      instances.push(messageInstance)

      onMounted(() => {
        visible.value = true
      })

      return () =>
        h(Message, {
          message: message.value,
          type: type.value,
          duration: duration.value,
          showClose: showClose.value,
          onClose: close,
          style: {
            top: `${verticalOffset}px`,
          },
        })
    },
  })

  app.mount(container)

  return messageInstance
}

const message = {
  success: (options: MessageOptions | string) => {
    return createMessage(
      typeof options === 'string' ? { message: options, type: 'success' } : { ...options, type: 'success' }
    )
  },
  warning: (options: MessageOptions | string) => {
    return createMessage(
      typeof options === 'string' ? { message: options, type: 'warning' } : { ...options, type: 'warning' }
    )
  },
  info: (options: MessageOptions | string) => {
    return createMessage(
      typeof options === 'string' ? { message: options, type: 'info' } : { ...options, type: 'info' }
    )
  },
  error: (options: MessageOptions | string) => {
    return createMessage(
      typeof options === 'string' ? { message: options, type: 'error' } : { ...options, type: 'error' }
    )
  },
}

export default message

