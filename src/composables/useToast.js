import { ref } from 'vue'

const toastState = ref({
  show: false,
  message: '',
  type: 'success',
  duration: 3000
})

let timeoutId = null

export function useToast() {
  const showToast = (message, type = 'success', duration = 3000) => {
    // Clear existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId)
    }

    toastState.value = {
      show: true,
      message,
      type,
      duration
    }

    timeoutId = setTimeout(() => {
      toastState.value.show = false
    }, duration)
  }

  const hideToast = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    toastState.value.show = false
  }

  return {
    toastState,
    showToast,
    hideToast
  }
}