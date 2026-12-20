<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'dark' | 'text'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--block': block }]"
  >
    <span v-if="loading">Yükleniyor...</span>
    <slot v-else />
  </button>
</template>

<style scoped>
.btn {
  border: 1px solid transparent;
  border-radius: var(--radius);
  cursor: pointer;
  font-family: inherit;
  font-weight: 500;
  letter-spacing: 0.04em;
  transition: background 0.15s, color 0.15s;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn--sm { padding: 6px 12px; font-size: 14px; }
.btn--md { padding: 12px 22px; font-size: 16px; }
.btn--lg { padding: 16px 28px; font-size: 18px; }
.btn--block { width: 100%; }
.btn--primary { background: var(--color-primary); color: #fff; }
.btn--primary:hover:not(:disabled) { background: var(--color-primary-dark); }
.btn--outline { background: #fff; color: var(--color-text); border-color: var(--color-text); }
.btn--outline:hover:not(:disabled) { background: var(--color-text); color: #fff; }
.btn--dark { background: var(--color-text); color: #fff; }
.btn--dark:hover:not(:disabled) { background: #000; }
.btn--text { background: transparent; color: var(--color-text); }
.btn--text:hover:not(:disabled) { color: var(--color-primary); }
</style>
EOFvv

cat > components/molecules/QuantitySelector.vue <<'EOF'
<script setup lang="ts">
interface Props {
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), { min: 1, max: 99 })

const model = defineModel<number>({ default: 1 })

const decrease = () => {
  if (model.value > props.min) model.value--
}
const increase = () => {
  if (model.value < props.max) model.value++
}
</script>

<template>
  <div class="qty">
    <BaseButton variant="text" size="sm" :disabled="model <= min" aria-label="Azalt" @click="decrease">−</BaseButton>
    <span class="qty__value">{{ model }}</span>
    <BaseButton variant="text" size="sm" :disabled="model >= max" aria-label="Artır" @click="increase">+</BaseButton>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: center; border: 1px solid var(--color-border); }
.qty__value { min-width: 36px; text-align: center; }
</style>
